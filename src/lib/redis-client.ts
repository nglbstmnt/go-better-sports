/**
 * Minimal Redis client using only Node's built-in `net` and `tls` modules,
 * so the project needs no extra package. Server-side only.
 *
 * It opens a connection, signs in, sends a batch of commands at once
 * (pipelining), reads their replies and closes the connection. That keeps
 * it simple and safe for serverless functions, which may be frozen or
 * stopped between requests. It speaks RESP2, which every Redis server
 * supports, and handles both `redis://` and `rediss://` (TLS) addresses.
 */

import net from "net";
import tls from "tls";

type Command = Array<string | number>;

/** A reply the Redis server sent back as an error (e.g. a wrong password). */
export class RedisReplyError extends Error {}

/** How long to wait for the server before giving up, in milliseconds. */
const TIMEOUT_MS = 10_000;

/**
 * Encodes a command in the Redis protocol: an array of byte-counted strings.
 * @param command - The command name and its arguments.
 */
function encode(command: Command): Buffer {
  const parts = command.map((part) => Buffer.from(String(part), "utf8"));
  const chunks: Buffer[] = [Buffer.from(`*${parts.length}\r\n`)];
  for (const part of parts) {
    chunks.push(Buffer.from(`$${part.length}\r\n`), part, Buffer.from("\r\n"));
  }
  return Buffer.concat(chunks);
}

/**
 * Reads one reply from the buffer, starting at `offset`.
 * @returns The reply and where the next one starts, or null if the buffer
 *   doesn't hold the whole reply yet.
 */
function parse(buffer: Buffer, offset: number): { value: unknown; next: number } | null {
  const lineEnd = buffer.indexOf("\r\n", offset);
  if (lineEnd === -1) return null;
  const type = String.fromCharCode(buffer[offset]);
  const line = buffer.toString("utf8", offset + 1, lineEnd);
  const afterLine = lineEnd + 2;

  switch (type) {
    case "+": // Simple string, e.g. OK
      return { value: line, next: afterLine };
    case "-": // Error
      return { value: new RedisReplyError(line), next: afterLine };
    case ":": // Integer
      return { value: Number(line), next: afterLine };
    case "$": {
      // Bulk string, prefixed with its length in bytes; -1 means null.
      const length = Number(line);
      if (length === -1) return { value: null, next: afterLine };
      if (buffer.length < afterLine + length + 2) return null;
      return { value: buffer.toString("utf8", afterLine, afterLine + length), next: afterLine + length + 2 };
    }
    case "*": {
      // Array of replies, prefixed with its item count; -1 means null.
      const count = Number(line);
      if (count === -1) return { value: null, next: afterLine };
      const items: unknown[] = [];
      let next = afterLine;
      for (let i = 0; i < count; i++) {
        const item = parse(buffer, next);
        if (!item) return null;
        items.push(item.value);
        next = item.next;
      }
      return { value: items, next };
    }
    default:
      throw new Error(`Unexpected reply from Redis: ${JSON.stringify(type)}`);
  }
}

/**
 * Builds the sign-in and database-selection commands from a connection URL
 * like redis://user:password@host:port/0.
 * @param url - The parsed connection URL.
 */
function setupCommands(url: URL): Command[] {
  const commands: Command[] = [];
  const password = decodeURIComponent(url.password);
  const username = decodeURIComponent(url.username);
  if (password) commands.push(username ? ["AUTH", username, password] : ["AUTH", password]);
  const db = url.pathname.replace("/", "");
  if (db && db !== "0") commands.push(["SELECT", db]);
  return commands;
}

/**
 * Connects to Redis, runs the commands in order and returns their replies.
 * @param connectionUrl - A redis:// or rediss:// address, e.g. from REDIS_URL.
 * @param commands - The commands to run, e.g. [["GET", "key"]].
 * @returns One reply per command, in the same order.
 * @throws RedisReplyError if the server rejects any command (including sign-in).
 */
export function redisCommands(connectionUrl: string, commands: Command[]): Promise<unknown[]> {
  const url = new URL(connectionUrl);
  const secure = url.protocol === "rediss:";
  const host = url.hostname;
  const port = Number(url.port || 6379);
  const setup = setupCommands(url);
  const all = [...setup, ...commands];

  return new Promise((resolve, reject) => {
    const socket = secure
      ? tls.connect({ host, port, servername: host })
      : net.connect({ host, port });
    const replies: unknown[] = [];
    let buffer = Buffer.alloc(0);
    let offset = 0;
    let settled = false;

    /** Ends the connection and settles the promise once. */
    const finish = (error: Error | null) => {
      if (settled) return;
      settled = true;
      socket.destroy();
      if (error) reject(error);
      else resolve(replies.slice(setup.length));
    };

    socket.setTimeout(TIMEOUT_MS, () => finish(new Error("Timed out waiting for the database.")));
    socket.on("error", (error) => finish(error));
    socket.on("close", () => finish(new Error("The database closed the connection early.")));
    socket.once(secure ? "secureConnect" : "connect", () => {
      socket.write(Buffer.concat(all.map(encode)));
    });

    socket.on("data", (chunk: Buffer) => {
      buffer = Buffer.concat([buffer, chunk]);
      try {
        // Read every complete reply now in the buffer.
        for (let reply = parse(buffer, offset); reply; reply = parse(buffer, offset)) {
          if (reply.value instanceof RedisReplyError) {
            finish(new RedisReplyError(`Database error: ${reply.value.message}`));
            return;
          }
          replies.push(reply.value);
          offset = reply.next;
        }
      } catch (error) {
        finish(error as Error);
        return;
      }
      if (replies.length === all.length) finish(null);
    });
  });
}

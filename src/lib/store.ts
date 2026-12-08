/**
 * Key-value storage used for site content and enquiries. Server-side only.
 *
 * Picks a backend from the environment variables, in this order:
 * 1. Upstash Redis over its REST API (UPSTASH_REDIS_REST_URL/TOKEN or
 *    KV_REST_API_URL/TOKEN), added by the "Upstash for Redis" integration.
 * 2. Any Redis server via a connection string (REDIS_URL, or KV_URL), added
 *    by the "Redis" integration on Vercel. Uses the small built-in client in
 *    redis-client.ts, so no extra package is needed.
 * 3. A local file, `.data/store.json`, for development without a database.
 */

import { promises as fs } from "fs";
import path from "path";
import { redisCommands } from "./redis-client";

type Command = Array<string | number>;

const restUrl = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
const restToken = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
const connectionUrl = process.env.REDIS_URL ?? process.env.KV_URL;

const backend: "rest" | "tcp" | "file" =
  restUrl && restToken ? "rest" : connectionUrl ? "tcp" : "file";

const FILE_PATH = path.join(process.cwd(), ".data", "store.json");

/** Which storage is in use, and whether saving will work there. */
export function storageStatus(): { kind: "redis" | "file"; canSave: boolean } {
  if (backend !== "file") return { kind: "redis", canSave: true };
  // Vercel's file system is read-only, so the file fallback can't save there.
  return { kind: "file", canSave: !process.env.VERCEL };
}

/**
 * Sends one command to Upstash Redis over its REST API.
 * @param command - The Redis command and its arguments, e.g. ["GET", "key"].
 * @returns The command's result.
 */
async function restCommand(command: Command): Promise<unknown> {
  const response = await fetch(restUrl as string, {
    method: "POST",
    headers: { Authorization: `Bearer ${restToken}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  const data = (await response.json()) as { result?: unknown; error?: string };
  if (!response.ok || data.error) {
    throw new Error(`Database error: ${data.error ?? response.status}`);
  }
  return data.result;
}

/**
 * Runs one or more Redis commands in order on whichever Redis backend is
 * configured, and returns their results in the same order.
 * @param commands - Commands such as ["SET", "key", "value"].
 */
async function redis(...commands: Command[]): Promise<unknown[]> {
  if (backend === "tcp") return redisCommands(connectionUrl as string, commands);
  const results: unknown[] = [];
  for (const command of commands) results.push(await restCommand(command));
  return results;
}

/** Reads the whole local store file, or an empty store if it doesn't exist yet. */
async function readFileStore(): Promise<Record<string, unknown>> {
  try {
    return JSON.parse(await fs.readFile(FILE_PATH, "utf8")) as Record<string, unknown>;
  } catch {
    return {};
  }
}

/**
 * Writes the whole local store file.
 * @param store - Every key and its value.
 */
async function writeFileStore(store: Record<string, unknown>): Promise<void> {
  if (!storageStatus().canSave) {
    throw new Error(
      "No database is connected, so changes can't be saved. Add a Redis database to the project in Vercel (Storage tab), then redeploy.",
    );
  }
  await fs.mkdir(path.dirname(FILE_PATH), { recursive: true });
  await fs.writeFile(FILE_PATH, JSON.stringify(store, null, 2), "utf8");
}

/**
 * Reads a JSON value.
 * @param key - Storage key.
 * @returns The stored value, or null if nothing is stored under that key.
 */
export async function getJSON<T>(key: string): Promise<T | null> {
  if (backend !== "file") {
    const [raw] = (await redis(["GET", key])) as Array<string | null>;
    return raw ? (JSON.parse(raw) as T) : null;
  }
  const store = await readFileStore();
  return (store[key] as T | undefined) ?? null;
}

/**
 * Saves a JSON value, replacing whatever was stored under the key.
 * @param key - Storage key.
 * @param value - Any JSON-serialisable value.
 */
export async function setJSON(key: string, value: unknown): Promise<void> {
  if (backend !== "file") {
    await redis(["SET", key, JSON.stringify(value)]);
    return;
  }
  const store = await readFileStore();
  store[key] = value;
  await writeFileStore(store);
}

/**
 * Adds an item to the front of a list, keeping at most `max` items.
 * @param key - Storage key of the list.
 * @param item - The item to add.
 * @param max - Maximum number of items to keep (oldest are dropped).
 */
export async function listPrepend(key: string, item: unknown, max = 500): Promise<void> {
  if (backend !== "file") {
    await redis(["LPUSH", key, JSON.stringify(item)], ["LTRIM", key, 0, max - 1]);
    return;
  }
  const store = await readFileStore();
  const list = Array.isArray(store[key]) ? (store[key] as unknown[]) : [];
  store[key] = [item, ...list].slice(0, max);
  await writeFileStore(store);
}

/**
 * Reads every item in a list, newest first.
 * @param key - Storage key of the list.
 */
export async function listAll<T>(key: string): Promise<T[]> {
  if (backend !== "file") {
    const [raw] = (await redis(["LRANGE", key, 0, -1])) as string[][];
    return (raw ?? []).map((entry) => JSON.parse(entry) as T);
  }
  const store = await readFileStore();
  return Array.isArray(store[key]) ? (store[key] as T[]) : [];
}

/**
 * Removes the first list item that matches a test.
 * @param key - Storage key of the list.
 * @param matches - Returns true for the item to remove.
 */
export async function listRemove<T>(key: string, matches: (item: T) => boolean): Promise<void> {
  if (backend !== "file") {
    const [raw] = (await redis(["LRANGE", key, 0, -1])) as string[][];
    const target = (raw ?? []).find((entry) => matches(JSON.parse(entry) as T));
    if (target) await redis(["LREM", key, 1, target]);
    return;
  }
  const store = await readFileStore();
  const list = Array.isArray(store[key]) ? (store[key] as T[]) : [];
  const index = list.findIndex(matches);
  if (index >= 0) {
    list.splice(index, 1);
    store[key] = list;
    await writeFileStore(store);
  }
}

/**
 * "Trusted by" strip listing client names.
 */

import { Container } from "@/components/ui/Container";

/**
 * Shows the client names in a white box. Hidden when there are none.
 * @param clients - Client names.
 */
export function TrustedBy({ clients }: { clients: string[] }) {
  if (clients.length === 0) return null;

  return (
    <section aria-labelledby="clients-title">
      <Container className="pb-16 md:pb-24">
        <div className="flex flex-wrap items-center gap-x-10 gap-y-3 rounded-2xl border border-line bg-white px-5 py-6 sm:px-8 sm:py-7">
          <h2
            id="clients-title"
            className="text-[13px] font-semibold uppercase tracking-[0.12em] text-subtle"
          >
            Trusted by
          </h2>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 sm:gap-x-10">
            {clients.map((client) => (
              <li key={client} className="font-display text-lg font-bold text-meta">
                {client}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

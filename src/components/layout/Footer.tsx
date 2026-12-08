/**
 * Site footer.
 */

import Image from "next/image";
import { siteName } from "@/data/site";
import { Container } from "@/components/ui/Container";

/**
 * Full logo and copyright line. The year updates automatically.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-on-dark-subtle">
      <Container className="flex flex-wrap justify-between gap-4 py-10 text-sm">
        <Image src="/images/logo-full.png" alt={siteName} width={78} height={96} />
        <p className="self-end">
          © {year} {siteName}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}

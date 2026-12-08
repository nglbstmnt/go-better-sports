/**
 * Brand logo shown in the header.
 */

import Image from "next/image";
import { siteName } from "@/data/site";

/**
 * The "gb" mark and company name, linking back to the top of the page.
 * The name scales with the screen width so it always fits on one line.
 */
export function Logo() {
  return (
    <a href="#top" className="flex min-w-0 items-center gap-2.5 text-paper no-underline sm:gap-3">
      <Image
        src="/images/logo-mark.png"
        alt=""
        width={43}
        height={44}
        priority
        className="h-9 w-auto sm:h-11"
      />
      <span className="whitespace-nowrap font-display text-[clamp(15px,4.8vw,20px)] font-black uppercase tracking-[0.02em]">
        {siteName}
      </span>
    </a>
  );
}

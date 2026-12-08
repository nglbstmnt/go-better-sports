/**
 * Donation card for the "Giving back" section.
 */

import Image from "next/image";
import type { Donation } from "@/types";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/ButtonLink";

/**
 * Text colour for the amount, chosen per donation.
 */
const amountTones = {
  rust: "text-rust",
  teal: "text-teal",
} as const;

/**
 * Shows the donation graphic, who received it, the amount, a short
 * description and an optional link to the recipient's post.
 * @param context - Event and recipient, shown as a small label.
 * @param amount - The headline figure, e.g. "₱60,000".
 * @param amountLabel - Text under the figure, e.g. "donated".
 * @param description - One or two sentences about the donation.
 * @param tone - Colour of the amount: `rust` or `teal`.
 * @param image - The graphic to show, with its alt text.
 * @param link - Optional button linking to a post about the donation.
 */
export function DonationCard({ context, amount, amountLabel, description, tone, image, link }: Donation) {
  return (
    <article className="reveal flex min-w-0 flex-[1_1_420px] flex-col overflow-hidden rounded-[18px] border border-cream-line bg-white">
      <Image
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt}
        className={cn(
          "block aspect-square w-full object-cover",
          image.position === "top" && "object-top",
        )}
        sizes="(min-width: 1200px) 556px, 100vw"
        unoptimized={/^https?:\/\//i.test(image.src)}
      />
      <div className="flex flex-auto flex-col gap-4 p-5 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-widest text-subtle">{context}</p>
        <div className="flex flex-col gap-1.5">
          <span className={cn("font-display text-[44px] font-black leading-none sm:text-[56px]", amountTones[tone])}>
            {amount}
          </span>
          <span className="text-[17px] font-semibold leading-snug">{amountLabel}</span>
        </div>
        <p className="text-[15px] leading-relaxed text-muted">{description}</p>
        {link && (
          <ButtonLink href={link.href} variant="dark" external className="mt-auto min-h-12 self-start">
            {link.label}
          </ButtonLink>
        )}
      </div>
    </article>
  );
}

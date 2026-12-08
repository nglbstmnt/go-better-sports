/**
 * "Giving back" section.
 */

import type { Donation } from "@/types";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DonationCard } from "@/components/cards/DonationCard";

/**
 * Section heading with intro, then one card per donation. Hidden when there
 * are no donations.
 * @param donations - The donations to show.
 */
export function Giving({ donations }: { donations: Donation[] }) {
  if (donations.length === 0) return null;

  return (
    <Section id="giving" tone="cream" labelledBy="giving-title">
      <SectionHeading
        id="giving-title"
        layout="split"
        eyebrow="Giving back"
        eyebrowTone="rust"
        title="More than a run. It’s a rescue."
        intro="Proceeds from both of our Merrell Trail Challenges went to animal rescues. Every runner on the trail helped."
      />
      <div className="flex flex-wrap gap-6">
        {donations.map((donation) => (
          <DonationCard key={donation.id} {...donation} />
        ))}
      </div>
    </Section>
  );
}

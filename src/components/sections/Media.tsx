/**
 * Event media section: the Spartan Philippines official media team.
 */

import type { MediaFeatureData } from "@/types";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { displayHeading } from "@/components/ui/SectionHeading";
import { MediaFeature } from "@/components/cards/MediaFeature";
import { cn } from "@/lib/cn";

/**
 * Heading and description on the left, list of media services on the right.
 * The two columns stack on smaller screens.
 * @param features - The media services to list.
 */
export function Media({ features }: { features: MediaFeatureData[] }) {
  return (
    <Section
      id="media"
      tone="ink"
      labelledBy="media-title"
      padding="py-16 md:py-20"
      className="flex flex-wrap items-center gap-x-16 gap-y-8"
    >
      <div className="min-w-0 flex-[2_1_520px]">
        <Eyebrow>Event media</Eyebrow>
        <h2 id="media-title" className={cn("reveal", displayHeading, "text-[clamp(34px,5vw,56px)]")}>
          Official media team for Spartan Philippines
        </h2>
        <p className="mt-5 max-w-[600px] text-base leading-relaxed text-on-dark-muted sm:mt-6 sm:text-lg">
          We don’t just run events, we capture them too. As the official media team for Spartan
          Philippines, we bring the same photo and video coverage to the events we organise.
        </p>
      </div>
      <ul className="flex flex-[1_1_300px] flex-col gap-3">
        {features.map((feature) => (
          <MediaFeature key={feature.label} {...feature} />
        ))}
      </ul>
    </Section>
  );
}

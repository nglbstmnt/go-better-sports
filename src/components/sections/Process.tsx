/**
 * "How we work" section.
 */

import type { ProcessStepData } from "@/types";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessStep } from "@/components/cards/ProcessStep";

/**
 * Section heading, then the numbered steps as an ordered list.
 * @param steps - The steps to show.
 */
export function Process({ steps }: { steps: ProcessStepData[] }) {
  return (
    <Section id="process" labelledBy="process-title">
      <SectionHeading id="process-title" title="How we work" className="mb-12" />
      <ol className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-8">
        {steps.map((step, index) => (
          <ProcessStep key={step.title} index={index} {...step} />
        ))}
      </ol>
    </Section>
  );
}

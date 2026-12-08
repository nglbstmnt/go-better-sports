/**
 * "What we organise" section.
 */

import type { Service } from "@/types";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/cards/ServiceCard";

/**
 * Section heading with intro, then one card per service.
 * @param services - The services to show.
 */
export function Services({ services }: { services: Service[] }) {
  return (
    <Section id="services" labelledBy="services-title">
      <SectionHeading
        id="services-title"
        layout="split"
        title="What we organise"
        intro="One team from first idea to final whistle: permits, venues, timing, volunteers, medical cover and the finish-line moment."
      />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </Section>
  );
}

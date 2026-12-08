/**
 * Contact section at the bottom of the page.
 */

import { contact } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "./ContactForm";

/**
 * Heading, short invitation and contact details on the left, enquiry form on
 * the right. The two columns stack on smaller screens.
 */
export function Contact() {
  return (
    <Section id="contact" tone="accent" labelledBy="contact-title" className="flex flex-wrap gap-10 md:gap-14">
      <div className="min-w-0 flex-[1_1_380px]">
        <h2
          id="contact-title"
          className="reveal font-display text-[clamp(40px,6vw,72px)] font-black uppercase leading-[0.95]"
        >
          Got an event in mind?
        </h2>
        <p className="mb-8 mt-5 max-w-[440px] text-base leading-relaxed sm:mt-6 sm:text-lg">
          Tell us the sport, the date and roughly how many people. We will come back with a plan and
          a quote.
        </p>
        <address className="flex flex-col gap-2.5 break-words text-base font-semibold not-italic">
          <a href={`mailto:${contact.email}`} className="text-ink underline underline-offset-[3px]">
            {contact.email}
          </a>
          <span>{contact.phone}</span>
          <span>{contact.address}</span>
        </address>
      </div>
      <ContactForm />
    </Section>
  );
}

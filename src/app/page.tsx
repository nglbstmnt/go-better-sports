/**
 * Home page. The site is a single page assembled from section components,
 * listed here in the order they appear.
 */

import { events } from "@/data/events";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { EventsSection } from "@/components/events/EventsSection";
import { Contact } from "@/components/sections/Contact";
import { Giving } from "@/components/sections/Giving";
import { Hero } from "@/components/sections/Hero";
import { Media } from "@/components/sections/Media";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { TrustedBy } from "@/components/sections/TrustedBy";

/**
 * Renders the skip link, header, every section inside <main>, and the footer.
 */
export default function HomePage() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Services />
        <EventsSection events={events} />
        <Giving />
        <Media />
        <Process />
        <TrustedBy />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

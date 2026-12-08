/**
 * Home page. The site is a single page assembled from section components,
 * listed here in the order they appear.
 */

import { getContent } from "@/lib/content";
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
 * Loads the latest content (saved from the admin page, or the defaults) and
 * renders the skip link, header, every section inside <main>, and the footer.
 */
export default async function HomePage() {
  const content = await getContent();

  return (
    <>
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero stats={content.stats} />
        <Services services={content.services} />
        <EventsSection events={content.events} />
        <Giving donations={content.donations} />
        <Media features={content.mediaFeatures} />
        <Process steps={content.processSteps} />
        <TrustedBy clients={content.clients} />
        <Contact contact={content.contact} />
      </main>
      <Footer />
    </>
  );
}

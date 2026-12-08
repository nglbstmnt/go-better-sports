/**
 * Site-wide content: navigation, hero stats, services, process steps, media
 * features, clients, donations, contact details and enquiry-form options.
 * Edit wording here rather than inside the components.
 */

import type {
  ContactDetails,
  Donation,
  MediaFeatureData,
  NavItem,
  ProcessStepData,
  Service,
  Stat,
} from "@/types";

export const siteName = "Go Better Sports";

export const navItems: NavItem[] = [
  { label: "Services", href: "#services" },
  { label: "Our work", href: "#work" },
  { label: "Media", href: "#media" },
  { label: "How we work", href: "#process" },
  { label: "Contact", href: "#contact" },
];

/** Replace the [XX] placeholders with real figures. */
export const stats: Stat[] = [
  { value: "[XX]+", label: "Events delivered" },
  { value: "[XX]k", label: "Participants" },
  { value: "[XX]", label: "Sports covered" },
  { value: "[XX] yrs", label: "In the game" },
];

export const services: Service[] = [
  {
    title: "Running events",
    body: "Fun runs, 10Ks and marathons with routes, permits, timing and medals sorted.",
  },
  {
    title: "Tournaments & leagues",
    body: "Football, futsal, basketball and more: fixtures, officials, venues and results.",
  },
  {
    title: "Corporate sports days",
    body: "Team-building games and sports days built around your people and goals.",
  },
  {
    title: "School & youth meets",
    body: "Safe, well-marshalled athletics and sports carnivals for young athletes.",
  },
  {
    title: "Event media",
    body: "Photo and video coverage of sporting events, as the official media team for Spartan Philippines.",
  },
];

export const processSteps: ProcessStepData[] = [
  { title: "Brief", body: "We learn your goals, audience, budget and date." },
  { title: "Plan", body: "Venue, permits, safety, suppliers and a run-of-show." },
  { title: "Deliver", body: "Our crew runs the day, from set-up to final whistle." },
  { title: "Wrap up", body: "Results, photos and a debrief to make next year better." },
];

export const mediaFeatures: MediaFeatureData[] = [
  { label: "Event photography", icon: "camera" },
  { label: "Video and highlight reels", icon: "video" },
  { label: "Content for social media", icon: "phone" },
];

export const clients: string[] = [
  "Merrell",
  "EastWest Ageas",
  "Injinji Philippines",
  "Spartan Philippines",
];

export const donations: Donation[] = [
  {
    id: "tails-of-freedom",
    context: "Merrell Trail Challenge · Tails of Freedom Animal Haven",
    amount: "100%",
    amountLabel: "of race proceeds donated",
    description:
      "The proceeds went to Tails of Freedom Animal Haven to support the animals in its care.",
    tone: "rust",
    image: {
      src: "/images/tails-of-freedom-poster.jpg",
      width: 900,
      height: 1125,
      alt: "Merrell Trail Challenge poster: More than a run, it's a rescue. 100% of proceeds go to Tails of Freedom Animal Haven.",
      position: "top",
    },
    link: {
      href: "https://www.facebook.com/reel/1960585881470270",
      label: "Watch the reel on Facebook",
    },
  },
  {
    id: "the-cat-house",
    context: "Merrell Trail Challenge · The Cat House",
    amount: "₱60,000",
    amountLabel: "donated",
    description:
      "The donation helped sponsor some of The Cat House’s rescues and buy what they need.",
    tone: "teal",
    image: {
      src: "/images/cat-house-thank-you.jpg",
      width: 900,
      height: 900,
      alt: "Thank you from The Cat House family to Go Better Sports for donating 60,000 pesos.",
    },
    link: {
      href: "https://www.facebook.com/solaandsiblings/posts/pfbid0CLM2GphXxLiZfX3HoEiAJ4JVpS96XEAQF3uYaExmtTRwcAW923tDpEUzTLzMy92sl",
      label: "See the post on Facebook",
    },
  },
];

export const contact: ContactDetails = {
  email: "gobettersports@gmail.com",
  phone: "[PHONE NUMBER]",
  address: "[OFFICE ADDRESS]",
};

export const eventTypeOptions: string[] = [
  "Running event",
  "Tournament",
  "Corporate sports day",
  "School or youth meet",
  "Event photo and video coverage",
  "Something else",
];

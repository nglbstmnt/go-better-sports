# Go Better Sports — Portfolio Website

A one-page portfolio site for Go Better Sports, built with **Next.js (App Router)**, **TypeScript** and **Tailwind CSS v4**.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Other scripts:

- `npm run build` creates a production build.
- `npm start` serves the production build.
- `npm run typecheck` runs the TypeScript compiler.

## Deploying to Vercel

Push the folder to a Git repository and import it in Vercel, or run `vercel --prod` from this folder.

## Project structure

```
src/
  app/
    layout.tsx        Fonts (Archivo, Inter), metadata, <html>
    page.tsx          Puts the sections together
    globals.css       Tailwind import, design tokens (@theme), focus ring, scroll animation
  data/
    events.ts         Every event: edit here to add, remove or change events
    site.ts           Navigation, stats, services, steps, clients, donations, contact details
  types/index.ts      Shared TypeScript types
  lib/cn.ts           Class-name helper
  components/
    ui/               Generic building blocks
      Container, Section, SectionHeading, Eyebrow, ButtonLink, Badge, FormField, icons
    layout/           SkipLink, Header, Logo, Footer
    cards/            StatCard, ServiceCard, ProcessStep, MediaFeature, DonationCard
    events/           EventsSection (year filter state), EventCard, FeaturedEventCard,
                      ScheduleTile, YearFilter, EventMeta, CharityBadge, categoryStyles
    sections/         Hero, Services, Giving, Media, Process, TrustedBy, Contact, ContactForm
public/images/        Logos and donation graphics
```

## Common edits

**Add an event:** add an object to `src/data/events.ts`. Events sort newest first by `sortKey` (an ISO date). An event with a `schedule` shows as a full-width featured card with date tiles. `charity: true` adds the "Charity run" badge.

**Change the accent colour:** edit `--color-accent` in `src/app/globals.css`. Every button, highlight and the contact section follow it.

**New event category:** add it to `EventCategory` in `src/types/index.ts` and give it a cover colour in `src/components/events/categoryStyles.ts`.

## Still to do before launch

- Replace the `[XX]` placeholders in `stats` and the phone and address in `contact` (`src/data/site.ts`).
- Connect the enquiry form: `handleSubmit` in `src/components/sections/ContactForm.tsx` is a stub. When you add validation, show error messages as text next to the field (WCAG 3.3.1 and 3.3.3).

## Accessibility

Built to WCAG 2.2 AA: a skip link, landmarks, labelled form fields with autocomplete, a high-contrast focus ring, 44px tap targets in the menu, a screen-reader announcement when the year filter changes, and colour contrast checked on every pair. Scroll animations and smooth scrolling are turned off for people who ask their device for reduced motion, and browsers without scroll-timeline support show everything without animation.

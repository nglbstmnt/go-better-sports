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

**Add an event:** use the admin page (see "Admin page"), or, before anything has been saved there, add an object to `src/data/events.ts`. Events sort newest first by `sortKey` (an ISO date). An event with a `schedule` shows as a full-width featured card with date tiles. `charity: true` adds the "Charity run" badge.

**Change the accent colour:** edit `--color-accent` in `src/app/globals.css`. Every button, highlight and the contact section follow it.

**New event category:** add it to `EventCategory` in `src/types/index.ts` and give it a cover colour in `src/components/events/categoryStyles.ts`.

## Still to do before launch

- Replace the `[XX]` placeholders in `stats` and the phone and address in `contact` (`src/data/site.ts`).
- Set up the admin page and its database (see "Admin page"). Until then, the contact form can't save enquiries on Vercel.

## Admin page

A hidden admin page lets you edit the site's content and read enquiries without touching code. It is never linked from the site and asks search engines not to index it.

**Reaching it:** open `/admin/<ADMIN_LINK_SECRET>` and enter `ADMIN_PASSWORD`. Any other address under `/admin` shows "not found". You stay signed in for 8 hours, or until you press **Sign out**.

**What you can edit:** events (including multi-date schedules), donations, stats, services, "How we work" steps, media services, client names and contact details. Each has its own tab, and **Save changes** puts it live straight away. The **Enquiries** tab lists messages from the contact form, with Reply and Delete buttons.

### Setting it up

1. **Choose a link secret and a password.** Generate a link secret with:
   ```bash
   node -e "console.log(require('crypto').randomBytes(18).toString('base64url'))"
   ```
2. **Locally:** copy `.env.example` to `.env.local` and fill in `ADMIN_LINK_SECRET` and `ADMIN_PASSWORD`. Without a database, changes and enquiries are saved to `.data/store.json`, which git ignores.
3. **On Vercel:**
   - Open the project's **Storage** tab, add a **Redis** or **Upstash for Redis** database from the Marketplace (the free plan is plenty) and connect it to the project. This adds the database variables for you (`REDIS_URL`, or `KV_REST_API_URL` and `KV_REST_API_TOKEN`). Either works.
   - Under **Settings › Environment Variables**, add `ADMIN_LINK_SECRET`, `ADMIN_PASSWORD` and, optionally, `ADMIN_SESSION_SECRET`.
   - Redeploy.

Until something is saved from the admin page, the site shows the defaults in `src/data`. After that, saved sections come from the database, so editing `src/data` no longer changes those sections on the live site.

**Keep the link private.** Anyone with both the link and the password can edit the site. To lock everyone out, change `ADMIN_LINK_SECRET` (and `ADMIN_SESSION_SECRET`) in Vercel and redeploy.

### How it's built

- `src/app/admin/[secret]/page.tsx`: the admin page (sign-in form or editor).
- `src/app/admin/actions.ts`: server actions for signing in and out, saving and deleting. Each one checks the session itself.
- `src/app/actions.ts`: the public contact form's server action.
- `src/lib/auth.ts`: link and password checks, plus the signed session cookie.
- `src/lib/admin-schema.ts`: describes every editable section. It drives both the forms and the checks. **Add a field here** to make it editable.
- `src/lib/admin-validate.ts`: cleans and checks submitted content on the server.
- `src/lib/store.ts`, `content.ts`, `enquiries.ts`: database access. Uses Redis on Vercel (via `REDIS_URL` or Upstash's REST API) and a local file in development.
- `src/lib/redis-client.ts`: a small built-in Redis client (no extra package), used with `REDIS_URL`.
- `src/components/admin/`: the editor, sign-in form and enquiries inbox.

## Accessibility

Built to WCAG 2.2 AA: a skip link, landmarks, labelled form fields with autocomplete, a high-contrast focus ring, 44px tap targets in the menu, a screen-reader announcement when the year filter changes, and colour contrast checked on every pair. Scroll animations and smooth scrolling are turned off for people who ask their device for reduced motion, and browsers without scroll-timeline support show everything without animation.

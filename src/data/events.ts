/**
 * Every event shown in the "Our events" section.
 * To add an event, add an object to this list. The page sorts events newest
 * first by `sortKey`, and an event with a `schedule` becomes a full-width
 * featured card with one tile per date.
 */

import type { SportEvent } from "@/types";

export const events: SportEvent[] = [
  {
    id: "injinji-running-clinic-2026",
    year: "2026",
    category: "Running clinic",
    sortKey: "2026-06-06",
    name: "Injinji Philippines 4th Running Clinic",
    description: "A morning running clinic by Injinji Philippines, co-presented by MBT.",
    location: "Met Park, Pasay City",
    when: "June 6, 2026 · 7:00–10:00 AM",
  },
  {
    id: "merrell-trail-challenge-2026",
    year: "2026",
    category: "Trail running",
    sortKey: "2026-09-06",
    charity: true,
    name: "Merrell Trail Challenge 2026",
    description: "Trail running challenge in the hills of San Mateo, Rizal.",
    location: "Timberland Heights, San Mateo, Rizal",
    when: "September 6, 2026",
  },
  {
    id: "eastwest-ageas-pickleball-2026",
    year: "2026",
    category: "Pickleball",
    sortKey: "2026-10-24",
    name: "EastWest Ageas Purple Pickleball Clinic and Tournament",
    description: "A six-date series of pickleball clinics and tournament play across Metro Manila.",
    location: "Venues across Metro Manila",
    when: "Sep 12, 19, 26 · Oct 3, 10, 24, 2026",
    courtsPerDay: 4,
    schedule: [
      { date: "Sep 12", type: "Clinic", time: "9AM – 1PM", venue: "Four Ecom, Pasay" },
      { date: "Sep 19", type: "Tournament", time: "9AM – 5PM", venue: "Four Ecom, Pasay" },
      { date: "Sep 26", type: "Clinic", time: "9AM – 3PM", venue: "Tela Park, Alabang" },
      { date: "Oct 3", type: "Tournament", time: "9AM – 5PM", venue: "SM Marikina" },
      { date: "Oct 10", type: "Clinic", time: "9AM – 1PM", venue: "Four Ecom, Pasay" },
      { date: "Oct 24", type: "Tournament", time: "9AM – 5PM", venue: "Don Antonio, QC" },
    ],
  },
  {
    id: "eastwest-ageas-outreach-2026",
    year: "2026",
    category: "Community outreach",
    sortKey: "2026-10-16",
    name: "EastWest Ageas Outreach Program",
    description: "A community outreach program in Capas, Tarlac.",
    location: "Sitio Tarukan, Capas, Tarlac",
    when: "October 16, 2026",
  },
  {
    id: "merrell-trail-experience-2025",
    year: "2025",
    category: "Trail running",
    sortKey: "2025-05-11",
    name: "Merrell Trail Experience",
    description: "A two-day trail running experience by Merrell, held with Edades Farms.",
    location: "Edades Farms, Taysan, Batangas",
    when: "May 10–11, 2025",
  },
  {
    id: "injinji-running-clinic-2025",
    year: "2025",
    category: "Running clinic",
    sortKey: "2025-06-01",
    name: "Injinji Philippines Running Clinic",
    description: "A running clinic by Injinji Philippines, powered by Outdoor Armory.",
    location: "Met Park, Pasay City",
    when: "June 1, 2025",
  },
  {
    id: "merrell-trail-challenge-2025",
    year: "2025",
    category: "Trail running",
    sortKey: "2025-09-14",
    charity: true,
    name: "Merrell Trail Challenge 2025",
    description: "Trail running challenge in the hills of San Mateo, Rizal.",
    location: "Corterra Eco Reserve, San Mateo, Rizal",
    when: "September 14, 2025",
  },
];

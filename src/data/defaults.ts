/**
 * Default site content, gathered from src/data into one object.
 * The site shows these until something is saved from the admin page, and
 * falls back to them for any section the database doesn't have yet.
 */

import type { SiteContent } from "@/types";
import { events } from "./events";
import {
  clients,
  contact,
  donations,
  mediaFeatures,
  processSteps,
  services,
  stats,
} from "./site";

/** Every editable section with its starting content. */
export const defaultContent: SiteContent = {
  events,
  donations,
  stats,
  services,
  processSteps,
  mediaFeatures,
  clients,
  contact,
};

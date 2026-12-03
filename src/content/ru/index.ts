import type { LocaleContent } from "../types";
import { ruAreas, ruComparison, ruDisclaimer, ruFaq, ruOwnership, ruProcess } from "./general";
import { ruProjects } from "./projects";

export const ru: LocaleContent = {
  projects: ruProjects,
  areas: ruAreas,
  faq: ruFaq,
  process: ruProcess,
  comparison: ruComparison,
  ownership: ruOwnership,
  disclaimer: ruDisclaimer,
};

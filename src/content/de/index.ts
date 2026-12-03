import type { LocaleContent } from "../types";
import { deAreas, deComparison, deDisclaimer, deFaq, deOwnership, deProcess } from "./general";
import { deProjects } from "./projects";

export const de: LocaleContent = {
  projects: deProjects,
  areas: deAreas,
  faq: deFaq,
  process: deProcess,
  comparison: deComparison,
  ownership: deOwnership,
  disclaimer: deDisclaimer,
};

import type { LocaleContent } from "../types";
import { heAreas, heComparison, heDisclaimer, heFaq, heOwnership, heProcess } from "./general";
import { heProjects } from "./projects";

export const he: LocaleContent = {
  projects: heProjects,
  areas: heAreas,
  faq: heFaq,
  process: heProcess,
  comparison: heComparison,
  ownership: heOwnership,
  disclaimer: heDisclaimer,
};

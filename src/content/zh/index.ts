import type { LocaleContent } from "../types";
import { zhAreas, zhComparison, zhDisclaimer, zhFaq, zhOwnership, zhProcess } from "./general";
import { zhProjects } from "./projects";

export const zh: LocaleContent = {
  projects: zhProjects,
  areas: zhAreas,
  faq: zhFaq,
  process: zhProcess,
  comparison: zhComparison,
  ownership: zhOwnership,
  disclaimer: zhDisclaimer,
};

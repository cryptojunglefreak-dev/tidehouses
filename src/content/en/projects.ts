import type { ProjectOverlay } from "../types";
import { enBase } from "./projects-base";
import { enNewA } from "./projects-new-a";
import { enNewB } from "./projects-new-b";

export const enProjects: Record<string, ProjectOverlay> = { ...enBase, ...enNewA, ...enNewB };

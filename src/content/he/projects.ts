import type { ProjectOverlay } from "../types";
import { heBase } from "./projects-base";
import { heNewA } from "./projects-new-a";
import { heNewB } from "./projects-new-b";

export const heProjects: Record<string, ProjectOverlay> = { ...heBase, ...heNewA, ...heNewB };

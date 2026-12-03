import type { ProjectOverlay } from "../types";
import { thBase } from "./projects-base";
import { thNewA } from "./projects-new-a";
import { thNewB } from "./projects-new-b";

export const thProjects: Record<string, ProjectOverlay> = { ...thBase, ...thNewA, ...thNewB };

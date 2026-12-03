import type { ProjectOverlay } from "../types";
import { zhBase } from "./projects-base";
import { zhNewA } from "./projects-new-a";
import { zhNewB } from "./projects-new-b";

export const zhProjects: Record<string, ProjectOverlay> = { ...zhBase, ...zhNewA, ...zhNewB };

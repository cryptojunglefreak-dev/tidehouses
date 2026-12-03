import type { ProjectOverlay } from "../types";
import { ruBase } from "./projects-base";
import { ruNewA } from "./projects-new-a";
import { ruNewB } from "./projects-new-b";

export const ruProjects: Record<string, ProjectOverlay> = { ...ruBase, ...ruNewA, ...ruNewB };

import type { CSSProperties } from "react";
import type { Project } from "@/types/project";

/** CSS variables for a project's colour world. Use with bg-[var(--p-bg)], text-[var(--p-deep)] etc. */
export function themeStyle(project: Pick<Project, "theme">): CSSProperties {
  return {
    "--p-bg": project.theme.bg,
    "--p-deep": project.theme.deep,
    "--p-accent": project.theme.accent,
  } as CSSProperties;
}

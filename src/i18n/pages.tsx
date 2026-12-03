/**
 * Page metadata and page bodies shared by the Polish, English and German routes.
 * Each route file is a two-liner that calls these with its language.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { getProject, getProjects } from "@/content";
import { formatThbShort } from "@/lib/format";
import { getImage } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";
import { ProjectView } from "@/views/ProjectView";
import { getDictionary } from "./index";
import type { Locale, RouteKey } from "./config";

export function layoutMeta(lang: Locale): Metadata {
  const t = getDictionary(lang);
  return {
    title: { default: `${t.meta.siteTitle} | ${siteConfig.name}`, template: `%s | ${siteConfig.name}` },
    description: t.meta.description,
  };
}

const pageMeta: Record<Exclude<RouteKey, "home">, (t: ReturnType<typeof getDictionary>) => { title: string; description: string }> = {
  projects: (t) => ({ title: t.meta.projectsTitle, description: t.meta.projectsDescription }),
  locations: (t) => ({ title: t.meta.locationsTitle, description: t.meta.locationsDescription }),
  gallery: (t) => ({ title: t.meta.galleryTitle, description: t.meta.galleryDescription }),
  buying: (t) => ({ title: t.meta.buyingTitle, description: t.meta.buyingDescription }),
  contact: (t) => ({ title: t.meta.contactTitle, description: t.meta.contactDescription }),
  privacy: (t) => ({ title: t.meta.privacyTitle, description: t.meta.privacyDescription }),
};

export function homeMeta(lang: Locale): Metadata {
  const t = getDictionary(lang);
  return {
    ...buildMetadata({ title: t.meta.homeTitle, description: t.meta.description, lang, page: "home" }),
    title: { absolute: `${t.meta.homeTitle} | ${siteConfig.name}` },
  };
}

export function staticMeta(lang: Locale, page: Exclude<RouteKey, "home">): Metadata {
  const meta = pageMeta[page](getDictionary(lang));
  return {
    ...buildMetadata({ ...meta, lang, page }),
    ...(page === "privacy" ? { robots: { index: false, follow: true } } : {}),
  };
}

export function projectParams() {
  return getProjects("pl").map((p) => ({ slug: p.slug }));
}

export function projectMeta(lang: Locale, slug: string): Metadata {
  const project = getProject(lang, slug);
  if (!project) return {};
  const t = getDictionary(lang);
  const img = getImage(project.heroImage);
  return buildMetadata({
    title: project.priceFrom ? t.meta.projectTitle(project.name, project.title, formatThbShort(project.priceFrom.thb, lang)) : `${project.name}: ${project.title}`,
    description: project.summary,
    lang,
    page: "projects",
    slug,
    image: { ...img, alt: `${project.name}, ${project.location.area} — ${t.meta.visualisationAlt}` },
  });
}

export function ProjectPage({ lang, slug }: { lang: Locale; slug: string }) {
  const project = getProject(lang, slug);
  if (!project) notFound();
  return <ProjectView project={project} lang={lang} />;
}

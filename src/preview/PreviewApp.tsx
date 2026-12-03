"use client";

import { useEffect, useRef, useState } from "react";
import { SiteShell } from "@/components/layout/SiteShell";
import { getProject } from "@/content";
import { parsePath, type Locale, type RouteKey } from "@/i18n/config";
import { hashToPath, pathToHash } from "@/lib/preview";
import { BuyingView } from "@/views/BuyingView";
import { ContactView } from "@/views/ContactView";
import { GalleryView } from "@/views/GalleryView";
import { HomeView } from "@/views/HomeView";
import { LocationsView } from "@/views/LocationsView";
import { NotFoundView } from "@/views/NotFoundView";
import { PrivacyView } from "@/views/PrivacyView";
import { ProjectsView } from "@/views/ProjectsView";
import { ProjectView } from "@/views/ProjectView";

const pages: Record<RouteKey, (lang: Locale) => React.ReactNode> = {
  home: (lang) => <HomeView lang={lang} />,
  projects: (lang) => <ProjectsView lang={lang} />,
  gallery: (lang) => <GalleryView lang={lang} />,
  locations: (lang) => <LocationsView lang={lang} />,
  buying: (lang) => <BuyingView lang={lang} />,
  contact: (lang) => <ContactView lang={lang} />,
  privacy: (lang) => <PrivacyView lang={lang} />,
};

function renderPath(path: string) {
  const parsed = parsePath(path);
  if (!parsed) return <SiteShell lang="pl"><NotFoundView lang="pl" /></SiteShell>;
  const { lang, key, slug } = parsed;
  if (slug) {
    const project = getProject(lang, slug);
    return (
      <SiteShell key={lang} lang={lang}>
        {project ? <ProjectView key={`${lang}-${slug}`} project={project} lang={lang} /> : <NotFoundView lang={lang} />}
      </SiteShell>
    );
  }
  return (
    <SiteShell key={lang} lang={lang}>
      {pages[key](lang)}
    </SiteShell>
  );
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Hash-routed preview of the whole site in one static page. */
export function PreviewApp() {
  const [path, setPath] = useState("/");
  const pendingAnchor = useRef<string | null>(null);

  useEffect(() => {
    const onHash = () => {
      const next = hashToPath(window.location.hash);
      setPath(next);
    };
    onHash();
    window.addEventListener("hashchange", onHash);

    // Internal links: turn "/inwestycje/bangrak-beach-apartments#zapytanie" into a hash route + scroll.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href");
      if (!a || !href || a.target === "_blank") return;

      if (href.startsWith("#")) {
        e.preventDefault();
        e.stopPropagation();
        scrollToId(href.slice(1));
        return;
      }
      if (!href.startsWith("/")) return;

      e.preventDefault();
      e.stopPropagation();
      const [p, anchor] = href.split("#");
      const hash = pathToHash(p);
      const targetPath = hash;
      if (targetPath === hashToPath(window.location.hash)) {
        if (anchor) scrollToId(anchor);
        else window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      pendingAnchor.current = anchor ?? null;
      window.location.hash = hash;
    };
    window.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("click", onClick, true);
    };
  }, []);

  useEffect(() => {
    const anchor = pendingAnchor.current;
    pendingAnchor.current = null;
    if (anchor) window.setTimeout(() => scrollToId(anchor), 60);
    else window.scrollTo({ top: 0 });
  }, [path]);

  return <>{renderPath(path)}</>;
}

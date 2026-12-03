import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Preview mode (NEXT_PUBLIC_PREVIEW=1): a single-file static build where pages are
 * switched by #hash instead of real URLs. Used only to show the site as a hosted preview;
 * the production build ignores everything here.
 */
export const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";

/** "/en/projects/lamai-bali-villas" → "/en/projects/lamai-bali-villas" (the hash carries the whole path). */
export function pathToHash(path: string) {
  const clean = path.split(/[?#]/)[0].replace(/\/+$/, "");
  return clean || "/";
}

/** Inverse of pathToHash. */
export function hashToPath(hash: string) {
  const h = hash.replace(/^#/, "");
  return h.startsWith("/") ? h.replace(/\/+$/, "") || "/" : "/";
}

/** Current route path — the real pathname, or the one encoded in the hash in preview mode. */
export function useRoutePath() {
  const pathname = usePathname();
  const [hashPath, setHashPath] = useState("/");

  useEffect(() => {
    if (!isPreview) return;
    const update = () => setHashPath(hashToPath(window.location.hash));
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  return isPreview ? hashPath : pathname;
}

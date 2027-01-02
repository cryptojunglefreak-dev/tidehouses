import { isPreview } from "@/lib/preview";

/** Ask the island guide on this page to show a place (lifestyle section, walking agent). */
export function openGuidePlace(id: string) {
  window.dispatchEvent(new CustomEvent("kv:guide-open", { detail: { id } }));
}

/** Make the walking agent say something now (the guide does this when a place is chosen). */
export function agentSay(text: string, img?: string) {
  window.dispatchEvent(new CustomEvent("kv:guide-say", { detail: { text, img: img ? thumb(img) : undefined } }));
}

/** A small version of a picture for the agent's tablet. */
function thumb(src: string) {
  return isPreview || src.startsWith("data:") ? src : `/_next/image?url=${encodeURIComponent(src)}&w=256&q=60`;
}

/** The picture that goes with an element he talks about: `data-guide-img`, else the photo inside it (already loaded). */
export function pictureOf(el: Element) {
  const own = el.getAttribute("data-guide-img");
  if (own) return thumb(own);
  const im = el.querySelector("img");
  return im?.complete && im.naturalWidth > 60 ? im.currentSrc || im.src : undefined;
}

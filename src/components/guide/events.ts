/** Ask the island guide on this page to show a place (lifestyle section, walking agent). */
export function openGuidePlace(id: string) {
  window.dispatchEvent(new CustomEvent("kv:guide-open", { detail: { id } }));
}

/** Make the walking agent say something now (the guide does this when a place is chosen). */
export function agentSay(text: string) {
  window.dispatchEvent(new CustomEvent("kv:guide-say", { detail: { text } }));
}

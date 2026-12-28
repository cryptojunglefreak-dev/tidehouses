"use client";

import { useCallback, useState } from "react";
import { useLang, useT } from "@/i18n/LangProvider";
import type { AgentFilters } from "@/lib/agent/filters";
import type { AgentCardWithImage, AgentEvent, AgentRequest, ChatMessage } from "@/lib/agent/protocol";
import { isPreview } from "@/lib/preview";

export interface Bubble {
  id: number;
  role: "user" | "assistant";
  content: string;
  cards?: AgentCardWithImage[];
  exact?: boolean;
  pending?: boolean;
}

let nextId = 1;

async function* readEvents(res: Response): AsyncGenerator<AgentEvent> {
  const reader = res.body!.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const l of lines) if (l.trim()) yield JSON.parse(l) as AgentEvent;
  }
  if (buffer.trim()) yield JSON.parse(buffer) as AgentEvent;
}

async function* localEvents(req: AgentRequest): AsyncGenerator<AgentEvent> {
  const { localAnswer } = await import("@/lib/agent/protocol");
  for (const e of localAnswer(req)) {
    if (e.type === "delta") {
      // reveal the text in small steps so it reads like the live agent
      const words = e.text.split(/(?<=\s)/);
      for (let i = 0; i < words.length; i += 3) {
        yield { type: "delta", text: words.slice(i, i + 3).join("") };
        await new Promise((r) => setTimeout(r, 18));
      }
    } else yield e;
  }
}

/**
 * One conversation with the Koh Villa Agent: messages, filters and the streaming call to /api/agent
 * (or the built-in matcher in the preview / when the API is unavailable). Shared by the hero chat
 * and the walking agent's mini chat.
 */
export function useAgentConversation() {
  const lang = useLang();
  const t = useT().agent;
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [filters, setFilters] = useState<AgentFilters>({});
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<"ai" | "basic" | null>(null);
  const preview = isPreview;

  const update = (id: number, fn: (b: Bubble) => Bubble) => setBubbles((list) => list.map((b) => (b.id === id ? fn(b) : b)));

  const ask = useCallback(
    async (text: string, nextFilters: AgentFilters, page?: string) => {
      if (busy) return;
      const history: ChatMessage[] = bubbles
        .filter((b) => !b.pending && b.content)
        .map((b) => ({ role: b.role, content: b.content }));
      const userBubble: Bubble = { id: nextId++, role: "user", content: text };
      const reply: Bubble = { id: nextId++, role: "assistant", content: "", pending: true };
      setBubbles((list) => [...list, userBubble, reply]);
      setBusy(true);

      const messages: ChatMessage[] = [...history, { role: "user", content: text }];
      const req: AgentRequest = { messages: messages.slice(-10), filters: nextFilters, lang, page };
      try {
        let events: AsyncGenerator<AgentEvent>;
        if (preview) events = localEvents(req);
        else {
          let res: Response | null = null;
          try {
            res = await fetch("/api/agent", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(req),
            });
          } catch {
            res = null;
          }
          if (res && res.status === 429) {
            const data = await res.json().catch(() => ({}));
            update(reply.id, (b) => ({ ...b, pending: false, content: data.message ?? t.retryLater }));
            return;
          }
          events = res && res.ok && res.body ? readEvents(res) : localEvents(req);
        }
        for await (const e of events) {
          if (e.type === "match") update(reply.id, (b) => ({ ...b, cards: e.cards, exact: e.exact }));
          else if (e.type === "delta") update(reply.id, (b) => ({ ...b, pending: false, content: b.content + e.text }));
          else if (e.type === "done") setMode(e.mode);
          else if (e.type === "error") update(reply.id, (b) => ({ ...b, content: e.message }));
        }
        update(reply.id, (b) => ({ ...b, pending: false }));
      } catch {
        update(reply.id, (b) => ({
          ...b,
          pending: false,
          content: b.content || t.connectionError,
        }));
      } finally {
        setBusy(false);
      }
    },
    [bubbles, busy, preview, lang, t],
  );

  const reset = () => {
    setBubbles([]);
    setFilters({});
    setMode(null);
  };

  return { bubbles, filters, setFilters, busy, mode, ask, reset };
}

"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { OfferCard, RichText } from "@/components/agent/AgentChat";
import { useAgentConversation } from "@/components/agent/useAgentConversation";
import { LogoMark } from "@/components/layout/Logo";
import { Icon } from "@/components/ui/Icon";
import { useT } from "@/i18n/LangProvider";
import { mergeFilters, parseQuery } from "@/lib/agent/filters";
import { useLang } from "@/i18n/LangProvider";
import { cn } from "@/lib/cn";

/**
 * The walking agent's small chat window: the same Koh Villa Agent as the chat in the hero, opened by
 * clicking his speech bubble. It sends what the visitor is looking at as context, so "how far is this
 * from the beach?" works on an offer's page.
 */
export function MiniChat({
  open,
  onClose,
  areas,
  hello,
  closeLabel,
  page,
  bottom,
}: {
  open: boolean;
  onClose: () => void;
  areas: string[];
  hello: string;
  closeLabel: string;
  /** What the visitor is looking at, passed to the agent as context. */
  page?: string;
  /** Distance from the bottom of the screen in px (above the offer pages' action bar). */
  bottom: number;
}) {
  const t = useT().agent;
  const lang = useLang();
  const { bubbles, filters, setFilters, busy, mode, ask, reset } = useAgentConversation();
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 60);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [bubbles]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    const next = mergeFilters(filters, parseQuery(text, areas, lang));
    setFilters(next);
    setInput("");
    void ask(text, next, page);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label={t.name}
      aria-hidden={!open}
      className={cn(
        "fixed inset-x-3 z-40 flex max-h-[min(70dvh,34rem)] flex-col overflow-hidden rounded-[1.5rem] bg-paper text-ink shadow-[0_30px_80px_-24px_rgb(11_42_54/0.55)] ring-1 ring-ink/[0.08] transition-[opacity,transform] duration-300 ease-[var(--ease-out-soft)] sm:inset-x-auto sm:left-5 sm:w-[23rem]",
        open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
      style={{ bottom, ["--agent-dot" as string]: "var(--color-tide)" }}
    >
      {/* header */}
      <div className="flex items-center gap-3 border-b border-stone-200 px-4 py-3">
        <LogoMark className="h-8 w-8 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="text-[0.9375rem] leading-tight font-[620]">{t.name}</p>
          <p className="flex items-center gap-1.5 text-[0.75rem] text-muted">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {t.status}
          </p>
        </div>
        {bubbles.length > 0 && (
          <button type="button" onClick={reset} className="h-8 rounded-full px-3 text-[0.75rem] font-[560] text-muted transition-colors hover:bg-stone-100 hover:text-ink">
            {t.restart}
          </button>
        )}
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="grid h-8 w-8 place-items-center rounded-full text-muted transition-colors hover:bg-stone-100 hover:text-ink"
        >
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* messages */}
      <div ref={scroller} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-[0.9375rem] leading-relaxed">
        <div className="max-w-[90%] rounded-[1.1rem] rounded-ss-md bg-stone-100 px-3.5 py-2.5">{hello}</div>
        {bubbles.map((b) =>
          b.role === "user" ? (
            <div key={b.id} className="ms-auto w-fit max-w-[85%] rounded-[1.1rem] rounded-se-md bg-ink px-3.5 py-2.5 text-white">
              {b.content}
            </div>
          ) : (
            <div key={b.id} className="space-y-2.5">
              <div className="max-w-[92%] rounded-[1.1rem] rounded-ss-md bg-stone-100 px-3.5 py-2.5">
                {b.pending && !b.content ? (
                  <span className="inline-flex gap-1 py-1" aria-label={t.typing}>
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted/60" style={{ animationDelay: `${i * 120}ms` }} />
                    ))}
                  </span>
                ) : (
                  <RichText text={b.content} />
                )}
              </div>
              {b.cards && b.cards.length > 0 && (
                <div className="-mx-4 flex snap-x gap-2.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
                  {b.cards.map((c) => (
                    <div key={c.slug} className="w-[13.5rem] shrink-0">
                      <OfferCard card={c} exact={b.exact} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ),
        )}
      </div>

      {/* input */}
      <form onSubmit={onSubmit} className="border-t border-stone-200 p-3">
        <div className="flex items-center gap-2 rounded-full bg-stone-100 p-1 ps-4 focus-within:ring-2 focus-within:ring-tide/40">
          <label htmlFor="mini-agent-input" className="sr-only">
            {t.inputLabel}
          </label>
          <input
            ref={inputRef}
            id="mini-agent-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={600}
            autoComplete="off"
            enterKeyHint="send"
            tabIndex={open ? 0 : -1}
            placeholder={t.placeholder}
            className="h-10 min-w-0 flex-1 bg-transparent text-[1rem] outline-none placeholder:text-muted sm:text-[0.9375rem]"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            tabIndex={open ? 0 : -1}
            aria-label={t.send}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ocean text-white transition-opacity disabled:opacity-35"
          >
            <Icon name="arrowUp" size={17} />
          </button>
        </div>
        <p className="mt-2 px-2 text-center text-[0.6875rem] leading-snug text-muted">{mode === "basic" ? t.footBasic : t.footAi}</p>
      </form>
    </div>
  );
}

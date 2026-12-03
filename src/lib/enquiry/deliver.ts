import "server-only";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { siteConfig } from "@/config/site";
import { enquiryIntents, type EnquiryInput } from "./validation";

export interface DeliveryResult {
  ok: boolean;
  channels: string[];
  error?: string;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function summaryLines(e: EnquiryInput) {
  return [
    ["Temat", enquiryIntents[e.intent]],
    ["Projekt", e.project || "—"],
    ["Lokal", e.unit ?? "—"],
    ["Imię i nazwisko", e.name],
    ["E-mail", e.email],
    ["Telefon", e.phone || "—"],
    ["Preferowany termin", e.preferredDate ?? "—"],
    ["Wiadomość", e.message || "—"],
    ["Strona", e.page ?? "—"],
    ["Język strony", e.lang.toUpperCase()],
  ] as const;
}

async function sendWithResend(e: EnquiryInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  const to = process.env.ENQUIRY_TO_EMAIL || siteConfig.contact.email;
  if (!apiKey || !from) return null;

  const rows = summaryLines(e)
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#625D54;vertical-align:top">${k}</td><td style="padding:6px 0">${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: e.email,
      subject: `${enquiryIntents[e.intent]}: ${e.project || "zapytanie ogólne"}${e.unit ? ` (${e.unit})` : ""} — ${e.name}`,
      html: `<table style="font-family:Arial,sans-serif;font-size:14px;color:#23272A">${rows}</table>`,
      text: summaryLines(e).map(([k, v]) => `${k}: ${v}`).join("\n"),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
  return "email";
}

async function sendToWebhook(e: EnquiryInput) {
  const url = process.env.ENQUIRY_WEBHOOK_URL;
  if (!url) return null;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type: "enquiry",
      receivedAt: new Date().toISOString(),
      intentLabel: enquiryIntents[e.intent],
      ...e,
      website: undefined,
    }),
  });
  if (!res.ok) throw new Error(`Webhook ${res.status}`);
  return "webhook";
}

/** Development fallback: keeps enquiries in .data/enquiries.ndjson so the form can be tested end-to-end locally. */
async function saveLocally(e: EnquiryInput) {
  if (process.env.NODE_ENV === "production") return null;
  const dir = path.join(process.cwd(), ".data");
  await mkdir(dir, { recursive: true });
  await appendFile(path.join(dir, "enquiries.ndjson"), JSON.stringify({ receivedAt: new Date().toISOString(), ...e }) + "\n");
  return "local-file";
}

export async function deliverEnquiry(e: EnquiryInput): Promise<DeliveryResult> {
  const channels: string[] = [];
  const errors: string[] = [];

  for (const send of [sendWithResend, sendToWebhook]) {
    try {
      const ch = await send(e);
      if (ch) channels.push(ch);
    } catch (err) {
      errors.push(err instanceof Error ? err.message : String(err));
    }
  }

  if (channels.length === 0 && errors.length === 0) {
    const ch = await saveLocally(e);
    if (ch) channels.push(ch);
  }

  if (errors.length) console.error("[enquiry] delivery errors:", errors);
  if (channels.length === 0) {
    return { ok: false, channels, error: errors.length ? "delivery_failed" : "not_configured" };
  }
  return { ok: true, channels };
}

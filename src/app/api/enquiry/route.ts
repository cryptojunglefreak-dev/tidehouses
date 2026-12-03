import { NextResponse } from "next/server";
import { deliverEnquiry } from "@/lib/enquiry/deliver";
import { normalizeEnquiry, validateEnquiry } from "@/lib/enquiry/validation";
import { getDictionary } from "@/i18n";

/** Simple in-memory rate limit per IP (per server instance). */

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  let raw: Record<string, unknown>;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json", message: getDictionary("pl").api.json }, { status: 400 });
  }

  const input = normalizeEnquiry(raw);
  const m = getDictionary(input.lang).api;

  // Bots: honeypot filled or submitted faster than a person can type. Pretend success, deliver nothing.
  if (input.website || (input.startedAt && Date.now() - input.startedAt < 2500)) {
    return NextResponse.json({ ok: true });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "rate_limited", message: m.rate },
      { status: 429 },
    );
  }

  const errors = validateEnquiry(input);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: "validation", errors, message: m.fix }, { status: 422 });
  }

  const result = await deliverEnquiry(input);
  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: result.error,
        message: m.failed,
      },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true });
}

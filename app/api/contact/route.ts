import { headers } from "next/headers";
import { NextResponse } from "next/server";

const MAX_BODY_BYTES = 8 * 1024;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const MAX_TRACKED_IPS = 2000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface RateEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateEntry>();

function getClientIp(reqHeaders: Headers): string {
  const cfIp = reqHeaders.get("cf-connecting-ip");
  if (cfIp) return cfIp.trim();
  const forwarded = reqHeaders.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  if (rateLimitStore.size > MAX_TRACKED_IPS) {
    for (const [key, entry] of rateLimitStore.entries()) {
      if (entry.resetAt <= now) rateLimitStore.delete(key);
    }
    if (rateLimitStore.size > MAX_TRACKED_IPS) {
      rateLimitStore.clear();
    }
  }

  const existing = rateLimitStore.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (existing.count >= RATE_MAX_REQUESTS) {
    const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return { allowed: false, retryAfterSec };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function parseContactPayload(raw: unknown):
  | { ok: true; data: { name: string; email: string; message: string; turnstileToken: string; honeypot: string } }
  | { ok: false; error: string } {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ok: false, error: "Invalid request payload." };
  }

  const record = raw as Record<string, unknown>;
  const name = typeof record.name === "string" ? stripHeaderBreaks(record.name) : "";
  const email = typeof record.email === "string" ? stripHeaderBreaks(record.email) : "";
  const message = typeof record.message === "string" ? record.message.trim() : "";
  const turnstileToken = typeof record.turnstileToken === "string" ? record.turnstileToken.trim() : "";
  const honeypot = typeof record.company === "string" ? record.company.trim() : "";

  if (name.length < 2 || name.length > 100) {
    return { ok: false, error: "Name must be between 2 and 100 characters." };
  }
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return { ok: false, error: "Please provide a valid email address." };
  }
  if (message.length < 10 || message.length > 1500) {
    return { ok: false, error: "Message must be between 10 and 1500 characters." };
  }

  return { ok: true, data: { name, email, message, turnstileToken, honeypot } };
}

async function verifyTurnstile(token: string, ip: string, secret: string): Promise<boolean> {
  if (!token) return false;
  try {
    const body = new URLSearchParams({
      secret,
      response: token,
      remoteip: ip,
    });
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return false;
    const json = (await res.json()) as { success?: boolean };
    return json.success === true;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const noStoreHeaders = { "Cache-Control": "no-store" };
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { ok: false, error: "Content-Type must be application/json." },
      { status: 415, headers: noStoreHeaders }
    );
  }

  const reqHeaders = await headers();
  const ip = getClientIp(reqHeaders);
  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many contact requests. Please wait a few minutes and try again." },
      {
        status: 429,
        headers: { ...noStoreHeaders, "Retry-After": String(rate.retryAfterSec) },
      }
    );
  }

  const rawText = await request.text();
  if (new TextEncoder().encode(rawText).byteLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Request body exceeds maximum allowed size." },
      { status: 413, headers: noStoreHeaders }
    );
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed JSON request body." },
      { status: 400, headers: noStoreHeaders }
    );
  }

  const parsed = parseContactPayload(parsedJson);
  if (!parsed.ok) {
    return NextResponse.json({ ok: false, error: parsed.error }, { status: 400, headers: noStoreHeaders });
  }

  if (parsed.data.honeypot.length > 0) {
    return NextResponse.json(
      { ok: false, error: "Invalid submission." },
      { status: 400, headers: noStoreHeaders }
    );
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const verified = await verifyTurnstile(parsed.data.turnstileToken, ip, turnstileSecret);
    if (!verified) {
      return NextResponse.json(
        { ok: false, error: "Spam verification failed. Please retry." },
        { status: 403, headers: noStoreHeaders }
      );
    }
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  const toEmail = process.env.CONTACT_TO_EMAIL || "sithavan2311@gmail.com";

  if (!resendApiKey || !fromEmail) {
    return NextResponse.json(
      {
        ok: false,
        fallback: "mailto",
        error: "Server email delivery is not configured yet. Opening your email draft instead.",
      },
      { status: 503, headers: noStoreHeaders }
    );
  }

  try {
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: parsed.data.email,
        subject: `Portfolio Inquiry from ${parsed.data.name}`,
        text: `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\n\n${parsed.data.message}`,
      }),
      signal: AbortSignal.timeout(5000),
    });

    if (!emailResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          fallback: "mailto",
          error: "Could not deliver via server email service. Please use your email app or copy below.",
        },
        { status: 502, headers: noStoreHeaders }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200, headers: noStoreHeaders });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        fallback: "mailto",
        error: "Email service timed out. Please use your email app or copy below.",
      },
      { status: 504, headers: noStoreHeaders }
    );
  }
}

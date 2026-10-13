import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;
const requests = new Map<string, { count: number; until: number }>();
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: NextRequest) {
  let input: unknown;
  try { input = await request.json(); } catch { return json({ error: "Please send a valid message." }, 400); }
  if (!input || typeof input !== "object") return json({ error: "Please send a valid message." }, 400);
  const data = input as Record<string, unknown>;
  if (typeof data.website === "string" && data.website.trim()) return json({ ok: true });
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";
  if (name.length < 2 || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || message.length < 10 || message.length > 5000) {
    return json({ error: "Check your name, email address, and message (10–5,000 characters)." }, 400);
  }
  const now = Date.now();
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const previous = requests.get(forwarded);
  if (previous && previous.until > now && previous.count >= MAX_PER_WINDOW) return json({ error: "Too many messages in a short time. Please try again in a minute." }, 429);
  requests.set(forwarded, !previous || previous.until <= now ? { count: 1, until: now + WINDOW_MS } : { count: previous.count + 1, until: previous.until });
  if (requests.size > 1000) for (const [key, entry] of requests) if (entry.until <= now) requests.delete(key);

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO || "czarzohaib@gmail.com";
  const from = process.env.CONTACT_FROM;
  if (!apiKey || !from) return json({ code: "NOT_CONFIGURED", error: "Email delivery is not configured yet." }, 503);
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject: `Portfolio enquiry from ${name}`, text: `Name: ${name}\nEmail: ${email}\n\n${message}` }),
      signal: AbortSignal.timeout(12_000)
    });
    if (!response.ok) { console.error("Resend delivery rejected the contact message:", response.status); return json({ error: "Email delivery failed. Please use the direct email link instead." }, 502); }
    return json({ ok: true });
  } catch (error) { console.error("Contact delivery error:", error); return json({ error: "Email delivery is temporarily unavailable. Please use the direct email link instead." }, 502); }
}

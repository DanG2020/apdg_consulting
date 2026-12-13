import { createHmac, randomUUID } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { z } from "zod";
import { cookies } from "next/headers";
import { after } from "next/server";
import { decodeReferral, referralCookie, studioTransport } from "@/lib/referral-attribution";
import { inquirySchema } from "@/lib/inquiry";
import { deliverInquiryAlert, inquiryNotificationSettings } from "@/lib/inquiry-notification";

export const runtime = "nodejs";
export const maxDuration = 30;

const MAX_BODY_BYTES = 18_000;
const WINDOW_MS = 15 * 60 * 1000;
const attempts = new Map<string, { count: number; until: number }>();

class BodyTooLarge extends Error {}

async function readBody(request: Request): Promise<unknown> {
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) throw new BodyTooLarge();
  const reader = request.body?.getReader();
  if (!reader) throw new Error("Missing request body");
  const decoder = new TextDecoder();
  let content = "";
  let size = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel().catch(() => undefined);
        throw new BodyTooLarge();
      }
      content += decoder.decode(value, { stream: true });
    }
    return JSON.parse(content + decoder.decode());
  } finally {
    reader.releaseLock();
  }
}

function rateLimit(request: Request) {
  const header = process.env.TRUSTED_CLIENT_IP_HEADER;
  const address = header && request.headers.get(header)?.split(",")[0]?.trim();
  const key = address?.slice(0, 100) || "shared";
  const now = Date.now();
  for (const [id, entry] of attempts) {
    if (entry.until <= now) attempts.delete(id);
  }
  const previous = attempts.get(key);
  const limit = address ? 10 : 60;
  if (previous && previous.count >= limit) return Math.ceil((previous.until - now) / 1000);
  if (previous) {
    previous.count += 1;
  } else if (attempts.size < 5000) {
    attempts.set(key, { count: 1, until: now + WINDOW_MS });
  } else {
    return Math.ceil(WINDOW_MS / 1000);
  }
  return 0;
}

function error(message: string, status: number, headers?: HeadersInit) {
  return Response.json({ message }, { status, headers });
}

function inquiryReference(request: Request, studio: ReturnType<typeof studioTransport>, inquiry: object) {
  const submission = z.uuid().safeParse(request.headers.get("Idempotency-Key"));
  if (!studio || !submission.success) return randomUUID();
  const digest = createHmac("sha256",studio.token)
    .update(JSON.stringify(["website-inquiry-v1",submission.data,inquiry])).digest("hex");
  return `${digest.slice(0,8)}-${digest.slice(8,12)}-8${digest.slice(13,16)}-8${digest.slice(17,20)}-${digest.slice(20,32)}`;
}

async function deliver(record: Record<string, unknown>, studio: ReturnType<typeof studioTransport>, notify: boolean) {
  if (studio) {
    try {
      const response = await fetch(studio.url,{
        method:"POST", headers:{"Content-Type":"application/json",Authorization:"Bearer "+studio.token},
        body:JSON.stringify(notify ? {...record,notify:true} : record), signal:AbortSignal.timeout(5500), redirect:"error", cache:"no-store",
      });
      if (!response.ok || (await response.json()).accepted!==true) throw new Error("Studio did not acknowledge inquiry");
      return "studio";
    } catch {
      if (!process.env.INQUIRY_WEBHOOK_URL) throw new Error("Studio delivery unavailable");
      console.warn("Studio inquiry sent to fallback",{reference:record.reference});
    }
  }
  const webhook = process.env.INQUIRY_WEBHOOK_URL;
  if (webhook) {
    const url = new URL(webhook);
    const localDevWebhook = process.env.NODE_ENV === "development" && url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    if ((!localDevWebhook && url.protocol !== "https:") || url.username || url.password) {
      throw new Error("Invalid webhook URL");
    }
    const token = process.env.INQUIRY_WEBHOOK_TOKEN;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify(record),
      signal: AbortSignal.timeout(8000),
      redirect: "error",
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Webhook rejected inquiry");
    return "fallback";
  }

  if (process.env.NODE_ENV !== "development") throw new Error("Webhook is required");
  const directory = join(process.cwd(), ".data");
  await mkdir(directory, { recursive: true, mode: 0o700 });
  await appendFile(join(directory, "inquiries.ndjson"), JSON.stringify(record) + "\n", { encoding: "utf8", mode: 0o600 });
  return "local";
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return error("Submit this inquiry from our contact page.", 403);
  }
  if (request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() !== "application/json") {
    return error("Send this inquiry as JSON.", 415);
  }
  const retryAfter = rateLimit(request);
  if (retryAfter) return error("Too many attempts. Please wait a few minutes and try again.", 429, { "Retry-After": String(retryAfter) });

  let data: unknown;
  try {
    data = await readBody(request);
  } catch (readError) {
    return readError instanceof BodyTooLarge
      ? error("This inquiry is too large. Shorten your message and try again.", 413)
      : error("We couldn’t read your inquiry. Please try again.", 400);
  }

  const result = inquirySchema.safeParse(data);
  if (!result.success) {
    return Response.json({ message: "Check the highlighted fields and try again.", fieldErrors: z.flattenError(result.error).fieldErrors }, { status: 422 });
  }

  const { faxNumber, ...inquiry } = result.data;
  if (faxNumber?.trim()) return error("We couldn’t accept this submission. Please clear any automatically filled fields and try again.", 422);

  const studio = studioTransport();
  const settings = inquiry.intent === "partner" ? undefined : inquiryNotificationSettings();
  const reference = inquiryReference(request, studio, inquiry);
  try {
    const attribution = inquiry.intent==="partner" ? undefined : decodeReferral((await cookies()).get(referralCookie)?.value);
    const destination = await deliver({ reference, receivedAt: new Date().toISOString(), ...inquiry,
      ...(inquiry.industry ? {sourceRoute:"/demos/"+inquiry.industry} : inquiry.intent==="partner" ? {sourceRoute:"/partners"} : {}),
      ...attribution,
    }, studio, Boolean(settings));
    if (destination === "studio" && studio && settings) {
      after(async () => { await deliverInquiryAlert(studio, settings, reference); });
    }
  } catch {
    console.error("Inquiry delivery failed", { reference });
    return error("We couldn’t deliver your inquiry. Your details are still on this page. Please try again later.", 503);
  }

  return Response.json({ reference }, { status: 201 });
}

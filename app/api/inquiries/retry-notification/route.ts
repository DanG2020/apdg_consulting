import { timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { deliverInquiryAlert, inquiryNotificationSettings } from "@/lib/inquiry-notification";
import { studioTransport } from "@/lib/referral-attribution";

export const runtime = "nodejs";
export const maxDuration = 30;

function json(state: string, status: number) {
  return Response.json({ state }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const studio = studioTransport();
  const header = request.headers.get("authorization");
  if (!studio || !header) return json("unauthorized", 401);
  const expected = Buffer.from("Bearer " + studio.token);
  const supplied = Buffer.from(header);
  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) return json("unauthorized", 401);

  const reference = z.uuid().safeParse(new URL(request.url).searchParams.get("reference"));
  if (!reference.success) return json("invalid-reference", 400);
  const settings = inquiryNotificationSettings();
  if (!settings) return json("notification-not-configured", 503);
  const state = await deliverInquiryAlert(studio, settings, reference.data);
  if (state === "sent") return json(state, 200);
  if (state === "busy") return json(state, 202);
  if (state === "expired") return json(state, 409);
  if (state === "unavailable") return json(state, 404);
  return json(state, 502);
}

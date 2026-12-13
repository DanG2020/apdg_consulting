import { setTimeout as delay } from "node:timers/promises";
import { z } from "zod";
import { services } from "../content/services";
import type { studioTransport } from "./referral-attribution";

type Studio = NonNullable<ReturnType<typeof studioTransport>>;
type Settings = { key: string; from: string; to: string };

export function inquiryNotificationSettings(): Settings | undefined {
  const key = process.env.RESEND_API_KEY?.trim();
  const from = process.env.INQUIRY_NOTIFICATION_FROM?.trim();
  const to = process.env.INQUIRY_NOTIFICATION_TO?.trim();
  if (!key || !from || !to || /[\r\n]/.test(from)) return;
  const sender = /^[^<>]+<([^<>]+)>$/.exec(from)?.[1] ?? from;
  if (z.email().safeParse(sender).success && z.email().safeParse(to).success) return { key, from, to };
}

const savedInquiry = z.object({
  name: z.string(), email: z.email(), business: z.string(), phone: z.string(), website: z.string(),
  description: z.string(), service: z.string(), budget: z.string(), startDate: z.iso.date().nullable(),
  industry: z.enum(["restaurant", "retail", "clinic", ""]), attribution: z.string(), partner: z.string().nullable(),
  receivedAt: z.iso.datetime({ offset: true }),
});
type Inquiry = z.infer<typeof savedInquiry>;
const claimResponse = z.object({ state: z.literal("claimed"), lease: z.uuid(), inquiry: savedInquiry });
const otherState = z.enum(["busy", "sent", "expired", "unavailable", "stale", "released"]);
const acceptedMessage = z.object({ id: z.string().min(1).max(128) });

const industryNames = { restaurant: "Restaurant", retail: "Clothing and retail", clinic: "Naturopathic clinic" };
const attributionNames: Record<string, string> = {
  validated: "Referral code matched in Studio",
  unconfirmed: "Referral code unconfirmed",
  expired: "Referral attribution expired",
  conflict: "Referral conflict flagged",
  duplicate: "Duplicate inquiry flagged",
};
const serviceNames: Record<string, string> = {
  "websites-ecommerce": "Websites and ecommerce",
  "custom-software": "Custom software",
  integrations: "Integrations and automation",
  "analytics-ai": "Marketing, growth, and analytics",
  security: "Software security review",
  support: "Managed care and technical support",
  "digital-assessment": "Complimentary digital assessment",
  "not-sure": "Not sure yet",
};

const escapeHtml = (text: string) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");

function message(settings: Settings, studio: Studio, reference: string, inquiry: Inquiry) {
  const service = Object.hasOwn(serviceNames, inquiry.service)
    ? serviceNames[inquiry.service]
    : services.find(item => item.id === inquiry.service)?.title;
  const subject = service && inquiry.service !== "not-sure" ? `New project inquiry — ${service}` : "New project inquiry";
  const received = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto", dateStyle: "medium", timeStyle: "short",
  }).format(new Date(inquiry.receivedAt)) + " (Toronto time)";
  const link = new URL("/referrals#inquiry-" + reference, studio.url).href;
  const attribution = Object.hasOwn(attributionNames, inquiry.attribution) ? attributionNames[inquiry.attribution] : "";
  const fields = [
    ["Name", inquiry.name],
    ["Business", inquiry.business],
    ["Email", inquiry.email],
    ["Phone", inquiry.phone],
    ["Website", inquiry.website],
    ["Service", service],
    ["Budget (CAD)", inquiry.budget],
    ["Preferred start", inquiry.startDate],
    ["Demo", inquiry.industry && industryNames[inquiry.industry]],
    ["Referral attribution", attribution && [attribution, inquiry.partner].filter(Boolean).join(" · ")],
    ["Received", received],
    ["Reference", reference],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));
  const rows = fields.map(([label, value]) =>
    `<tr><th scope="row" style="text-align:left;vertical-align:top;padding:9px 16px 9px 0;border-bottom:1px solid #e5e9f1;font-size:14px">${escapeHtml(label)}</th><td style="padding:9px 0;border-bottom:1px solid #e5e9f1;overflow-wrap:anywhere;font-size:14px">${escapeHtml(value)}</td></tr>`,
  ).join("");
  const intro = "Adam, a new project inquiry has been saved in APDG Studio.";
  const reply = "Reply directly to this email to contact the customer.";
  return {
    from: settings.from, to: [settings.to], reply_to: inquiry.email, subject,
    text: [subject, intro, fields.map(([label, value]) => `${label}: ${value}`).join("\n"),
      "Project description\n" + inquiry.description, "View in APDG Studio\n" + link, reply].join("\n\n"),
    html: `<div style="max-width:620px;margin:0 auto;padding:28px 20px;color:#142238;font:16px/1.55 Arial,sans-serif">
      <p style="color:#435574;font-size:13px;font-weight:bold">APDG CONSULTING · WEBSITE INQUIRY</p>
      <h1 style="font-size:26px;line-height:1.2">${escapeHtml(subject)}</h1>
      <p>${intro}</p><table style="width:100%;border-collapse:collapse">${rows}</table>
      <h2 style="font-size:18px;margin-bottom:8px">Project description</h2>
      <p style="overflow-wrap:anywhere">${escapeHtml(inquiry.description).replace(/\r?\n/g, "<br>")}</p>
      <p><a href="${escapeHtml(link)}" style="display:inline-block;padding:12px 18px;background:#17243b;color:#fff;border-radius:6px;text-decoration:none;font-weight:bold">View inquiry in APDG Studio</a></p>
      <p style="color:#435574;font-size:14px">${reply}</p>
    </div>`,
  };
}

async function studioAlert(studio: Studio, data: object) {
  const response = await fetch(studio.url, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + studio.token },
    body: JSON.stringify(data), redirect: "error", cache: "no-store", signal: AbortSignal.timeout(3500),
  });
  if (!response.ok) throw new Error("Studio alert state update failed");
  return response.json() as Promise<unknown>;
}

async function sendEmail(settings: Settings, studio: Studio, reference: string, inquiry: Inquiry) {
  const body = JSON.stringify(message(settings, studio, reference, inquiry));
  let status: number | undefined;
  for (const attempt of [0, 1]) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json", Authorization: "Bearer " + settings.key,
        "Idempotency-Key": "apdg-inquiry/" + reference,
      },
      body, redirect: "error", cache: "no-store", signal: AbortSignal.timeout(3500),
    }).catch(() => undefined);
    status = response?.status;
    if (response?.ok) {
      const result = acceptedMessage.safeParse(await response.json().catch(() => undefined));
      if (result.success) return { id: result.data.id };
    } else {
      await response?.body?.cancel().catch(() => undefined);
      if (status && status < 500 && ![408, 409, 429].includes(status)) break;
    }
    if (attempt === 0) await delay(400);
  }
  return { status };
}

export async function deliverInquiryAlert(studio: Studio, settings: Settings, reference: string) {
  try {
    const result = await studioAlert(studio, { action: "claim", reference });
    const claim = claimResponse.safeParse(result);
    if (!claim.success) {
      const state = z.object({ state: otherState }).safeParse(result);
      if (!state.success) throw new Error("Studio returned an invalid alert state");
      if (!["busy", "sent"].includes(state.data.state)) {
        console.warn("Inquiry alert could not be claimed", { reference, state: state.data.state });
      }
      return state.data.state;
    }
    const { lease, inquiry } = claim.data;
    const sent = await sendEmail(settings, studio, reference, inquiry);
    if (!sent.id) {
      console.error("Inquiry email notification failed", { reference, providerStatus: sent.status });
      await studioAlert(studio, { action: "release", reference, lease });
      return "failed";
    }
    const acknowledged = await studioAlert(studio, { action: "sent", reference, lease, providerId: sent.id });
    if (!z.object({ state: z.literal("sent") }).safeParse(acknowledged).success) {
      throw new Error("Studio did not record the notification receipt");
    }
    return "sent";
  } catch {
    console.error("Inquiry notification could not be completed", { reference });
    return "failed";
  }
}

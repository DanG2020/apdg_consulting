import { createHmac, timingSafeEqual } from "node:crypto";

export const referralCookie = "apdg_referral";
export const referralLifetime = 30 * 24 * 60 * 60;
const codePattern = /^[a-z0-9][a-z0-9-]{2,39}$/;

export function studioTransport() {
  const raw = process.env.STUDIO_INQUIRY_WEBHOOK_URL;
  const token = process.env.STUDIO_INQUIRY_TOKEN;
  if (!raw || !token || token.length < 32) return;
  try {
    const url = new URL(raw);
    const local = process.env.NODE_ENV==="development" && url.protocol==="http:"
      && ["localhost","127.0.0.1","[::1]"].includes(url.hostname);
    if ((!local && url.protocol!=="https:") || url.username || url.password || url.search || url.hash || url.pathname!=="/api/inquiries") return;
    return {url,token};
  } catch { return; }
}

function signature(value: string) {
  const secret = process.env.REFERRAL_ATTRIBUTION_SECRET;
  if (!secret || secret.length<32) return;
  return createHmac("sha256",secret).update(value).digest("base64url");
}

export function encodeReferral(code: string, now: number) {
  const value = code + "." + Math.floor(now/1000);
  const signed = signature(value);
  return signed ? value + "." + signed : undefined;
}

export function decodeReferral(raw?: string, now = Date.now()) {
  if (!raw || raw.length>110) return;
  const parts = raw.split(".");
  const [code,epoch,provided] = parts;
  if (parts.length!==3 || !codePattern.test(code) || !/^\d{10}$/.test(epoch)) return;
  const expected = signature(code+"."+epoch);
  if (!expected || provided.length!==expected.length || !/^[a-zA-Z0-9_-]+$/.test(provided)
    || !timingSafeEqual(Buffer.from(expected),Buffer.from(provided))) return;
  const seen = Number(epoch)*1000;
  if (seen>now || now-seen>referralLifetime*1000) return;
  return {referralCode:code,referralSeenAt:new Date(seen).toISOString()};
}

export async function verifyReferralCode(code: string) {
  const studio = studioTransport();
  if (!studio || !codePattern.test(code)) return false;
  const url = new URL(studio.url);
  url.searchParams.set("ref",code);
  try {
    const response = await fetch(url,{headers:{Authorization:"Bearer "+studio.token},redirect:"error",cache:"no-store",signal:AbortSignal.timeout(2500)});
    if (!response.ok) return false;
    return (await response.json()).active===true;
  } catch { return false; }
}

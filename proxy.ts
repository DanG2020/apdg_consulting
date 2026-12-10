import { NextResponse, type NextRequest } from "next/server";
import { decodeReferral, encodeReferral, referralCookie, referralLifetime, verifyReferralCode } from "./lib/referral-attribution";

export async function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const code = request.nextUrl.searchParams.get("ref");
  if (!code || request.method!=="GET" || request.headers.has("next-router-prefetch")
    || request.headers.get("purpose")==="prefetch" || decodeReferral(request.cookies.get(referralCookie)?.value)) return response;
  const signed = encodeReferral(code,Date.now());
  if (signed && await verifyReferralCode(code)) {
    response.cookies.set(referralCookie,signed,{
      httpOnly:true, sameSite:"lax", secure:request.nextUrl.protocol==="https:", path:"/", maxAge:referralLifetime,
    });
    response.headers.set("Cache-Control","private, no-store");
  }
  return response;
}

export const config = { matcher:["/demos","/demos/restaurant","/demos/retail","/demos/clinic"] };

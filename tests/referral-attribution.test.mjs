import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

const source = await readFile(new URL("../lib/referral-attribution.ts",import.meta.url),"utf8");
const compiled = ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const { decodeReferral, encodeReferral, referralLifetime, studioTransport } = await import("data:text/javascript;base64,"+Buffer.from(compiled).toString("base64"));

test("first-party attribution rejects altered codes, expired claims, and future dates", () => {
  process.env.REFERRAL_ATTRIBUTION_SECRET="fictional-attribution-key-for-an-isolated-unit-test";
  const now=Date.parse("2026-12-10T20:00:00Z");
  const cookie=encodeReferral("valid-partner",now);
  assert.deepEqual(decodeReferral(cookie,now),{referralCode:"valid-partner",referralSeenAt:"2026-12-10T20:00:00.000Z"});
  assert.equal(decodeReferral(cookie.replace("valid-partner","fake-partner"),now),undefined);
  assert.equal(decodeReferral(cookie,now+referralLifetime*1000+1),undefined);
  assert.equal(decodeReferral(cookie,now-1),undefined);
  assert.equal(decodeReferral("bad..value",now),undefined);
});

test("Studio transport requires a narrow HTTPS endpoint and a strong server credential", () => {
  process.env.STUDIO_INQUIRY_TOKEN="fictional-bearer-key-for-an-isolated-unit-test";
  process.env.STUDIO_INQUIRY_WEBHOOK_URL="https://studio.example/api/inquiries";
  assert.equal(studioTransport().url.pathname,"/api/inquiries");
  for(const invalid of ["http://studio.example/api/inquiries","https://studio.example/api/inquiries?ref=abc","https://user@studio.example/api/inquiries","https://studio.example/settings"]){
    process.env.STUDIO_INQUIRY_WEBHOOK_URL=invalid;
    assert.equal(studioTransport(),undefined);
  }
  process.env.STUDIO_INQUIRY_WEBHOOK_URL="https://studio.example/api/inquiries";
  process.env.STUDIO_INQUIRY_TOKEN="weak";
  assert.equal(studioTransport(),undefined);
});

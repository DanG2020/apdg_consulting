import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

async function compile(file, rewrite = source => source) {
  const source = await readFile(new URL(file, import.meta.url), "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  return "data:text/javascript;base64," + Buffer.from(rewrite(compiled)).toString("base64");
}

const services = await compile("../content/services.ts");
const notificationModule = await compile("../lib/inquiry-notification.ts", source => source
  .replace('"zod"', JSON.stringify(import.meta.resolve("zod")))
  .replace('"../content/services"', JSON.stringify(services)));
const { deliverInquiryAlert } = await import(notificationModule);
const reference = "64b0de2b-2c03-44e1-84b0-1999ac33209b";
const lease = "cdbffa49-4b1b-48b7-a8d5-8ca0483cc9bc";
const studio = { url: new URL("https://studio.example/api/inquiries"), token: "fixture-studio-bearer" };
const settings = { from: "APDG Website <website@example.test>", to: "adam@example.test", key: "fixture-resend-key" };
const inquiry = {
  name: "Jane <Test>", email: "jane@example.test", business: "Example Landscapes", phone: "416-555-0100",
  website: "https://example.test", description: "Line one\n<script>unsafe</script>", service: "websites-ecommerce",
  budget: "Under $1,500", startDate: "2027-01-01", industry: "retail", attribution: "validated",
  partner: "Fictional & Partner", receivedAt: "2026-12-13T15:00:00+00:00",
};
const claim = { state: "claimed", lease, inquiry };

test("Resend retries use the same email body and key, then acknowledge delivery in Studio", async t => {
  const sends = [];
  const updates = [];
  t.mock.method(globalThis, "fetch", async (url, init) => {
    const body = JSON.parse(init.body);
    if (String(url) === String(studio.url)) {
      assert.equal(init.method, "PATCH");
      updates.push(body);
      return Response.json(body.action === "claim" ? claim : { state: "sent" });
    }
    assert.equal(url, "https://api.resend.com/emails");
    sends.push({ key: init.headers["Idempotency-Key"], body });
    if (sends.length === 1) throw new Error("Simulated lost response");
    return Response.json({ id: "resend-fixture-receipt" });
  });
  assert.equal(await deliverInquiryAlert(studio, settings, reference), "sent");
  assert.equal(sends.length, 2);
  assert.deepEqual(sends[0], sends[1]);
  assert.equal(sends[0].key, "apdg-inquiry/" + reference);
  const { body } = sends[0];
  assert.deepEqual(body.to, [settings.to]);
  assert.equal(body.reply_to, inquiry.email);
  assert.match(body.html, /Jane &lt;Test&gt;/);
  assert.match(body.html, /Fictional &amp; Partner/);
  assert.match(body.html, /Line one<br>&lt;script&gt;unsafe&lt;\/script&gt;/);
  assert.match(body.text, /Toronto time/);
  assert.ok(body.text.includes("https://studio.example/referrals#inquiry-" + reference));
  assert.equal(updates[1].providerId, "resend-fixture-receipt");
});

test("a rejected email leaves a recoverable alert and an already-sent alert never calls Resend", async t => {
  const actions = [];
  let priorSend = false;
  t.mock.method(console, "error", () => {});
  t.mock.method(globalThis, "fetch", async (url, init) => {
    if (String(url) === String(studio.url)) {
      const { action } = JSON.parse(init.body);
      actions.push(action);
      return Response.json(action === "claim" ? (priorSend ? { state: "sent" } : claim) : { state: "released" });
    }
    assert.equal(url, "https://api.resend.com/emails");
    assert.equal(priorSend, false);
    return Response.json({ message: "Fixture provider rejection" }, { status: 403 });
  });
  assert.equal(await deliverInquiryAlert(studio, settings, reference), "failed");
  priorSend = true;
  assert.equal(await deliverInquiryAlert(studio, settings, reference), "sent");
  assert.deepEqual(actions, ["claim", "release", "claim"]);
});

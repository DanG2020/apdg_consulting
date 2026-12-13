# APDG Consulting website

A Next.js App Router marketing site for an Ontario software and technology consultancy. Use Node.js 20.19 or later and npm.

## Local development

```sh
npm install
npm run dev
```

Open the localhost URL printed by Next.js. When no inquiry webhook is configured, the development server saves successful inquiries to `.data/inquiries.ndjson`. This file is ignored by Git. Use fictional data in development and remove local records when they are no longer needed.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/services` | Six services, each with a direct link |
| `/pricing` | Project pricing, support plans at `#support`, and FAQ |
| `/about` | Team and approach |
| `/work` | Client work and interactive demos |
| `/process` | Interactive project stages |
| `/contact` | Consultation form |
| `/api/inquiries` | Server-side inquiry endpoint |

## Edit the site

- `content/company.ts` — company name, tagline description, logo path, real email and phone, social links, service area, and support hours. Put a logo under `public/` and use a path such as `/brand/logo.webp`. An empty value uses the graphical wordmark placeholder. Empty contact and social links are hidden.
- `content/team.ts` — names, bios, headshot paths, and optional LinkedIn URLs. Add real photos under `public/team/` and set each member’s `photo` to a path such as `/team/adam.webp`. An empty path shows initials.
- `content/services.ts`, `content/pricing.ts`, and `content/work.ts` — service catalogue, pricing and support limits, and project examples. Contact service choices come from the same service catalogue.
- `content/process.ts` — stage descriptions and deliverables for the Our Process page.
- `app/globals.css` — brand colours, typography, spacing, and responsive layouts. `app/icon.tsx` generates the starter browser icon.

## Production and inquiry delivery

Deploy to a Node-compatible Next.js host. This site uses a server route and requires a running Next.js server. Set `SITE_URL` to the public HTTPS origin before building. Without it the sitemap is empty and `robots.txt` asks search engines to avoid the placeholder site.

Set `INQUIRY_WEBHOOK_URL` to a trusted HTTPS endpoint that stores the inquiry or queues a notification before returning success. Set `INQUIRY_WEBHOOK_TOKEN` if the receiver expects a Bearer token. Put secrets in your hosting environment. For local use, copy `.env.example` to `.env.local` and fill in only the settings needed.

### Project inquiry email alerts

For an installation using APDG Studio, apply Studio migration `202612130002_inquiry_email_alerts.sql` and deploy Studio first. In the website’s server environment set `RESEND_API_KEY`, `INQUIRY_NOTIFICATION_FROM` (a verified Resend sender) and `INQUIRY_NOTIFICATION_TO` (the staffed mailbox). Then deploy the website. The customer confirmation follows the Studio save. Email delivery uses the saved Studio record. Partner interest and introductions submitted through the Partners page continue to use their existing Studio workflow.

If an alert fails, use the inquiry reference from the server log or Studio to retry just the notification. Make a server-side POST to `/api/inquiries/retry-notification?reference=<uuid>` with the existing Studio bearer in the Authorization header. A sent alert is acknowledged without a second message. If a previous sender still holds the lease, retry after two minutes. After 23 hours from the first attempt, check Resend history before any manual follow-up because Resend’s deduplication expires after 24 hours. Keep bearer and Resend keys in the server’s secret store.

The handler sends JSON containing the inquiry fields, a unique `reference`, and a UTC `receivedAt` timestamp. Optional empty fields are omitted. The receiving service can use the reference as its deduplication key. Its non-2xx responses, timeouts, and redirect responses are treated as failures. In production, a missing webhook also returns an error. Visitors see success only after the integration accepts the inquiry.

The endpoint validates input and limits request size, uses a hidden spam field, and applies a process-local request limit. If your reverse proxy reliably overwrites a client IP header, set `TRUSTED_CLIENT_IP_HEADER` to that header name for per-client limits. Otherwise the server uses a shared limit. For multi-instance production hosts, also configure edge rate limiting on `POST /api/inquiries`. Restrict access to stored inquiries and set a retention schedule on the receiving service.

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

## Project and demo artwork

The BendPoint Advisory showcase uses the founder image from the [client’s live site](https://www.bendpointadvisory.ca/images/founder-city-1000.webp), saved locally as `public/work/bendpoint-advisory.webp`.

The vintage storefront uses `public/demos/vintage-jacket.webp`, generated with the built-in ImageGen tool and optimized to WebP. Rafter Vintage and the product shown are fictional demo content.

**Image prompt**

> Photorealistic natural editorial product photography for a fictional Toronto vintage clothing store ecommerce demonstration. Wide landscape, 3:2 composition. One distinctive dark indigo vintage workwear chore jacket hanging from a plain wooden hanger on a steel rail against a muted warm cream plaster wall, with a second subtly blurred olive garment off to the far right. Medium-close framing, jacket centered slightly right but ample neutral negative space at left, front-facing, visually readable at small size. A narrow shadow from a tall studio window, natural directional daylight, tactile denim, warm modern editorial magazine atmosphere, restrained cinematic contrast, true fabric detail. No people, no logos, no text, no graphics, no price tags, no grain filter, no mockup browser. The only hero garment is a classic loose-cut dark blue chore jacket with three visible patch pockets.

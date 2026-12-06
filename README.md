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
| `/work` | Illustrative projects |
| `/contact` | Consultation form |
| `/api/inquiries` | Server-side inquiry endpoint |

## Edit the site

- `content/company.ts` — company name, tagline description, logo path, real email and phone, social links, service area, and support hours. Put a logo under `public/` and use a path such as `/brand/logo.webp`. An empty value uses the graphical wordmark placeholder. Empty contact and social links are hidden.
- `content/team.ts` — names, bios, headshot paths, and optional LinkedIn URLs. Add real photos under `public/team/` and set each member’s `photo` to a path such as `/team/adam.webp`. An empty path shows initials.
- `content/services.ts`, `content/pricing.ts`, and `content/work.ts` — service catalogue, pricing and support limits, and illustrative projects. Contact service choices come from the same service catalogue.
- `app/globals.css` — brand colours, typography, spacing, and responsive layouts. `app/icon.tsx` generates the starter browser icon.

## Production and inquiry delivery

Deploy to a Node-compatible Next.js host. This site uses a server route and requires a running Next.js server. Set `SITE_URL` to the public HTTPS origin before building. Without it the sitemap is empty and `robots.txt` asks search engines to avoid the placeholder site.

Set `INQUIRY_WEBHOOK_URL` to a trusted HTTPS endpoint that stores the inquiry or queues a notification before returning success. Set `INQUIRY_WEBHOOK_TOKEN` if the receiver expects a Bearer token. Put secrets in your hosting environment. For local use, copy `.env.example` to `.env.local` and fill in only the settings needed.

The handler sends JSON containing the inquiry fields, a unique `reference`, and a UTC `receivedAt` timestamp. Optional empty fields are omitted. The receiving service can use the reference as its deduplication key. Its non-2xx responses, timeouts, and redirect responses are treated as failures. In production, a missing webhook also returns an error. Visitors see success only after the integration accepts the inquiry.

The endpoint validates input and limits request size, uses a hidden spam field, and applies a process-local request limit. If your reverse proxy reliably overwrites a client IP header, set `TRUSTED_CLIENT_IP_HEADER` to that header name for per-client limits. Otherwise the server uses a shared limit. For multi-instance production hosts, also configure edge rate limiting on `POST /api/inquiries`. Restrict access to stored inquiries and set a retention schedule on the receiving service.

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

# Tornexus

Use Node 22 and npm. Run `npm ci`, copy `.env.example` to `.env.local`, and run `npm run dev`. Open http://localhost:3000. Build with `npm run build` and serve with `npm start`. Deploy as a Next.js server over HTTPS. The inquiry route and per-request CSP nonce require a runtime.

## Before launch

- Set SITE_URL to the canonical HTTPS origin before building. Fill CONTACT_EMAIL and verified company profile URLs. Empty social links are omitted. Without a contact address, footer and privacy links lead to the form.
- Edit lib/content.ts to verify which offers are available, populate the three founder profiles, and update company details. Set photo to a path like /team/name.webp under public. The page uses branded placeholders until profiles are supplied. The first five services are assumed available and R&D is planned. Review the privacy text, mailbox retention and access with the business.
- Configure a verified Resend sender in INQUIRY_FROM, a monitored INQUIRY_TO inbox and a sending-only RESEND_API_KEY on the server. Never prefix these with NEXT_PUBLIC_. Confirm receipt in the intended inbox with a non-sensitive staging inquiry. A success message means provider acceptance. No database is used.
- Have the reverse proxy overwrite CLIENT_IP_HEADER's named header with one client IP and block direct access to the app origin. Without that header all visitors share a five-request window per 15 minutes. The in-memory limiter resets at restart. For distributed hosting enforce a shared limit at the edge and cap request sizes and timeouts there too.
- The four root SVGs are originals. The current emblem is in `public/tornexus-icon-white.svg`, with a black variant alongside it. The hero animates the segments of the white SVG individually. The header and footer pair the emblem with the angular wordmark. The hero and network are decorative simulations.

## Testing

With Chrome installed, run `npm run build` then `npm test`. Playwright starts a server on port 3211 with a local mock for Resend. Never use the mock in deployment.

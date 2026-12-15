# BSO Fintax - Website (Demo Build)

A modern, fast and secure replacement for the current BSO Fintax WordPress site, built with **Next.js** and hosted on **Vercel**.

|               |                                                                       |
| ------------- | --------------------------------------------------------------------- |
| **Live demo** | https://bso-client.vercel.app                                         |
| **Status**    | Demo build complete, **awaiting client review and approval**          |
| **Version**   | 1.3 (15 December 2026)                                                |
| **Next step** | Client approval, then Phase 2 (see [Next steps](#next-steps-phase-2)) |
| **Full docs** | [`docs/PROJECT_DOCUMENTATION.md`](docs/PROJECT_DOCUMENTATION.md)      |
| **SEO plan**  | [`docs/SEO_STRATEGY.md`](docs/SEO_STRATEGY.md)                        |
| **Reports**   | [`docs/SEO_TOOLS_AND_REPORTS.md`](docs/SEO_TOOLS_AND_REPORTS.md)      |

> The demo is hidden from search engines on purpose, so it cannot compete with the firm's real website while it is being reviewed. Indexing turns on only when `ALLOW_INDEXING=true` is set on the Production deployment at launch.

---

## Where the project stands

### Done and working

- **Marketing site:** Home, About, Services overview, Contact.
- **Services:** 6 categories and **27 service pages**, all pre-built for speed. Each page has an overview, who it is for, what we do, the process and FAQs.
- **Islamic Finance and Global** are top-level menu items, so the firm's differentiators stand out.
- **VAT calculator** tool with rates, formulas, common mistakes and FAQs.
- **Simple, calm design:** one flat header and layout, with a light fade-in as sections scroll into view.
- **Free 30-minute consultation booking.** The booking arrives by **real email** to the firm's inbox, with a calendar invite attached.
- **Paid appointment booking** (15 paid services, 4 meeting types: Zoom, WhatsApp, Teams, In-House) with a checkout page.
- **Contact form.** Enquiries arrive by **real email** and Reply goes straight to the visitor.
- **Security basics:** secrets kept on the server only, spam trap on the booking and contact forms, input checks, and no card details ever sent to our server.
- **SEO foundation:** unique titles and descriptions for every page, canonical URLs, Open Graph and Twitter share cards with a generated image, `sitemap.xml` (38 pages), `robots.txt`, structured data (JSON-LD) for the firm, breadcrumbs and services, and permanent redirects from 36 old WordPress URLs to their new pages. Booking and checkout pages are kept out of search. Everything stays hidden until the launch switch is turned on. See [`docs/SEO_STRATEGY.md`](docs/SEO_STRATEGY.md).
- **Speed:** the home page is a server component with small interactive islands, and the hero image is served with `next/image`. Mobile Lighthouse Performance went from 65 to 95 (LCP 4.6 s to 2.9 s, TBT 720 ms to 70 ms). Accessibility is 97, Best Practices 100 and SEO 100 in live mode. See [`docs/SEO_TOOLS_AND_REPORTS.md`](docs/SEO_TOOLS_AND_REPORTS.md).
- **Quality checks:** automatic lint, type check, formatting and build on every pull request, plus a Lighthouse report attached to each pull request (warnings only, it never blocks a merge).

### Working as a demonstration only

| Area                                 | How it behaves today                                                                                                                                                                                   | What it needs for the live site                 |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------- |
| **Payments**                         | No payment gateway. Only the test card `4242 4242 4242 4242` is accepted, and the team gets an email marked **[TEST PAYMENT]**. Any other card is cleared and the visitor is sent to the Contact page. | Real payment provider (for example Stripe)      |
| **Appointment times**                | Available slots are simulated, not read from a real calendar.                                                                                                                                          | Real availability and double-booking protection |
| **Prices**                           | Every paid service shows a placeholder price of £150.                                                                                                                                                  | The firm's real price list                      |
| **Contact details and social links** | Placeholders (example email, phone and profile links).                                                                                                                                                 | The firm's real details                         |
| **Customer emails**                  | Emails go to the firm only. Customers do not receive a confirmation or receipt yet.                                                                                                                    | Customer confirmation and receipt emails        |

### Not built yet

- Insights / blog, Corporation Tax estimator and UK Tax Calendar (planned in the original scope, not in this demo).
- Privacy policy, terms, cookie consent and accessibility statement.
- SEO content that needs the client (real address, per-service copy, reviews, Google Business Profile).
- Automated tests (unit and end-to-end).
- Content management for staff, and a database.
- The Compliance category page has no service pages under it yet.

---

## What we need from the client

1. Approval of the overall direction and **colour**.
2. Real **contact details**, opening hours and social links.
3. The **price list** for each bookable service.
4. Branding files (logo, colours) if different from the current placeholders.
5. Real copy, photography and team details, plus legal text (privacy, terms).
6. A decision on how bookings should work (calendar rules, who confirms, refunds).
7. Access to the domain and a payment provider account when we reach Phase 2.

---

## Next steps (Phase 2)

Once the client approves the demo, the work moves from "demonstration" to "ready to go live".

> **How to read this table.** Estimates are in **working days for one full-stack developer** and are indicative. They are confirmed after the client's decisions above. Cost = days × the agreed daily rate.

| #   | Work package                  | What the client gets                                                                              | Time                                           | Cost      |
| --- | ----------------------------- | ------------------------------------------------------------------------------------------------- | ---------------------------------------------- | --------- |
| 1   | **Real payments**             | Stripe checkout, payment confirmation, customer receipt and confirmation emails, refunds handling | 4 to 6 days                                    | £____     |
| 2   | **Real booking system**       | Database, real availability set by the firm, no double bookings, calendar invites to both sides   | 5 to 7 days                                    | £____     |
| 3   | **Content management**        | Staff can edit services, prices, FAQs and text without a developer                                | 5 to 8 days                                    | £____     |
| 4   | **Insights (blog)**           | Article list, tags, search, article pages                                                         | 3 to 4 days                                    | £____     |
| 5   | **More tools**                | Corporation Tax estimator and UK Tax Calendar                                                     | 3 days                                         | £____     |
| 6   | **Legal and compliance**      | Privacy policy, terms, cookie consent, accessibility statement                                    | 2 days                                         | £____     |
| 7   | **SEO and migration prep**    | Real address and copy in the markup, Search Console, `noindex` removed at launch                  | 2 to 3 days                                    | £____     |
| 8   | **Testing and accessibility** | Automated tests, accessibility audit, cross-browser and mobile checks                             | 3 days                                         | £____     |
| 9   | **Security hardening**        | Rate limiting, bot protection, security headers, dependency scanning                              | 1 to 2 days                                    | £____     |
| 10  | **Launch**                    | Domain cut-over, Search Console, monitoring, handover and training                                | 1 to 2 days                                    | £____     |
|     | **Total**                     |                                                                                                   | **about 29 to 40 working days (6 to 8 weeks)** | **£____** |

**Suggested order:** 1 + 2 + 9 first (so the site can take real bookings), then 3 + 4 + 5, then 6 + 7 + 8 + 10 for launch. Each group ends with something the client can see and approve.

**Optional extra, quoted separately:** client portal with login and document upload.

**Running costs after launch** (paid to third parties, confirmed at the time): hosting, domain, payment provider fees, email service, database, and the content management plan if one is chosen.

### Approval flow

1. Client reviews the live demo and sends feedback.
2. We apply the agreed changes to the demo.
3. Client approves the scope, price and timeline in writing.
4. Phase 2 starts with work packages 1, 2 and 9.

---

## For developers

The app lives in [`bso-client/`](bso-client).

### Run locally

```bash
cd bso-client
npm install
cp .env.example .env     # then fill in your own values
npm run dev              # http://localhost:3000
```

### Scripts

| Command                       | What it does                                      |
| ----------------------------- | ------------------------------------------------- |
| `npm run dev`                 | Start the dev server                              |
| `npm run build` / `npm start` | Production build and server                       |
| `npm run lint`                | ESLint                                            |
| `npm run typecheck`           | Generates Next route types, then runs TypeScript  |
| `npm run format:check`        | Prettier check (`npm run format` fixes it)        |
| `npm run seo:audit`           | Checks titles, canonicals, redirects and schema   |
| `npm run report:lighthouse`   | Lighthouse report (add `:desktop` for desktop)    |
| `npm run report:pagespeed`    | PageSpeed Insights report: `-- https://your-site` |

### Environment variables

Secrets live in `bso-client/.env` locally and in **Vercel → Settings → Environment Variables** when deployed. `.env` is never committed.

| Variable               | Secret? | Purpose                                                                              |
| ---------------------- | ------- | ------------------------------------------------------------------------------------ |
| `SMTP_HOST`            | Yes     | Mail server address                                                                  |
| `SMTP_PORT`            | No      | Mail server port (default 587)                                                       |
| `SMTP_USER`            | Yes     | Mail account username                                                                |
| `SMTP_PASS`            | **Yes** | Mail account password (use an app password)                                          |
| `MAIL_FROM`            | No      | Sender shown on emails (optional)                                                    |
| `FREE_CONSULTATION_TO` | Yes     | Inbox that receives bookings, test payments and contact enquiries                    |
| `NEXT_PUBLIC_SITE_URL` | No      | Public website address (visible in the browser)                                      |
| `ALLOW_INDEXING`       | No      | Set to `true` on Production at launch to allow search engines. Leave unset otherwise |

Rules: never add `NEXT_PUBLIC_` to a secret, never commit `.env`, and rotate the password straight away if it is ever shared. In Vercel, mark `SMTP_PASS` as **Sensitive** and redeploy after any change.

### Where things are

| Path                                                      | What it holds                                                               |
| --------------------------------------------------------- | --------------------------------------------------------------------------- |
| `src/app/`                                                | Pages and the three API routes (`free-consultation`, `checkout`, `contact`) |
| `src/lib/mail.ts`                                         | Shared, server-only email helpers                                           |
| `src/lib/booking.ts`, `payment.ts`                        | Booking rules and card helpers                                              |
| `src/lib/services.ts`, `service-details.ts`, `content.ts` | Typed site content                                                          |
| `src/lib/seo.ts`, `seo-copy.ts`, `legacy-redirects.ts`    | SEO metadata, page copy and old-URL redirects                               |
| `src/components/`                                         | UI components, including `booking/`. `home-page.tsx` is a server component  |
| `scripts/`                                                | SEO audit, PageSpeed Insights and Lighthouse summary scripts                |

### Deployment

Pushing to `main` deploys to Vercel. Every pull request gets its own preview link, and GitHub Actions must be green (lint, type check, format, build) before merging. A separate Lighthouse workflow attaches speed reports to each pull request. Commit messages follow Conventional Commits (checked by commitlint).

---

Detailed scope, architecture, standards and the full change log are in [`docs/PROJECT_DOCUMENTATION.md`](docs/PROJECT_DOCUMENTATION.md).

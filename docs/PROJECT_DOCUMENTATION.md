# BSO Fintax — Sample Website

### Project Documentation (v1.3)

|                    |                                                                                                       |
| ------------------ | ----------------------------------------------------------------------------------------------------- |
| **Project**        | BSO Fintax — Chartered Certified Accountants (Sample / Demo Build)                                    |
| **Type**           | Marketing website with a small server side (email routes only; no database)                           |
| **Framework**      | Next.js (App Router) + TypeScript                                                                     |
| **Hosting**        | Vercel                                                                                                |
| **Purpose**        | Live demonstration to the client of a modern, fast, secure replacement for the current WordPress site |
| **Status**         | **Demo build complete — awaiting client review and approval** (15 December 2026)                      |
| **Live demo**      | https://bso-client.vercel.app (hidden from search engines)                                            |
| **Document owner** | Usama (Jeftrend)                                                                                      |

> **How to read this document.** Sections 1–22 are the original plan and standards. Where the build differs from the plan, the **Project Status** section below and the "As built" notes in Sections 3, 5, 6, 7, 8 and 12 are the source of truth. The Phase 2 estimate is in Section 20.

---

## Project Status (as of 15 December 2026)

### Summary

The demo is built, deployed on Vercel and passing CI. It is ready for the client to review. Three features send **real email** (free consultation booking, test-payment booking, contact enquiry). The SEO technical foundation is built and switched off until launch (see [`SEO_STRATEGY.md`](SEO_STRATEGY.md)). Everything involving money, availability and prices is still demonstration-grade and is the main work of Phase 2.

### Delivered

| Area                      | Status | Notes                                                                                                              |
| ------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------ |
| Pages                     | Done   | Home, About, Services overview, Contact, Book free consultation, Book an appointment, Checkout                     |
| Services                  | Done   | 6 categories, 27 service pages, statically generated (`generateStaticParams`)                                      |
| Navigation                | Done   | Services, Islamic Finance, Global, Tools, About + booking CTA                                                      |
| VAT calculator            | Done   | Client-side tool with rates, formulas, mistakes and FAQs                                                           |
| Design                    | Done   | One simple, flat style with a light scroll-in animation                                                            |
| Free consultation booking | Done   | Validated, honeypot spam trap, real email with `.ics` calendar file                                                |
| Paid booking + checkout   | Demo   | 15 paid services (plus the free 30-minute booking), 4 meeting modes; test card only (see below)                    |
| Contact form              | Done   | Real email; Reply goes straight to the visitor                                                                     |
| Security basics           | Done   | Secrets server-side only, input validation, header-injection protection, no card data sent to the server           |
| CI / workflow             | Done   | GitHub Actions (lint, typecheck, format, build), Husky, lint-staged, commitlint, Vercel previews                   |
| Performance               | Done   | Home page is a server component with small client islands; hero via `next/image`. Mobile Lighthouse 95             |
| Reports                   | Done   | `seo:audit`, Lighthouse CI (PR workflow, warnings only), PageSpeed Insights script. See `SEO_TOOLS_AND_REPORTS.md` |
| SEO foundation            | Done   | Titles, descriptions, canonicals, Open Graph, `sitemap.xml`, JSON-LD, noindex on booking pages                     |
| Legacy redirects          | Done   | 36 old WordPress URLs redirect (308) to the new pages; spam URLs are left to 404                                   |
| Demo safeguard            | Done   | `ALLOW_INDEXING` switch: meta `noindex`, `X-Robots-Tag` header and `robots.txt` disallow all until set             |

### Demonstration-only behaviour (must change for go-live)

| Area                      | Today                                                                                                                                                                          | For production                                              |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| Payment                   | No gateway. Only `4242 4242 4242 4242` is accepted; the team receives an email marked **[TEST PAYMENT]**. Any other card is cleared and the visitor is directed to `/contact`. | Payment provider (e.g. Stripe), webhooks, receipts, refunds |
| Availability              | Slots are simulated by a deterministic hash in `lib/booking.ts`, not a real calendar                                                                                           | Real availability, double-booking protection, database      |
| Prices                    | Placeholder £150 for all paid services                                                                                                                                         | Real price list                                             |
| Contact details / socials | Placeholders in `lib/site.ts`                                                                                                                                                  | Real details                                                |
| Customer emails           | Sent to the firm's inbox only                                                                                                                                                  | Customer confirmation and receipt emails                    |
| Rate limiting             | None (honeypot only)                                                                                                                                                           | Rate limit + bot protection on all API routes               |

### Not built (planned in the original scope)

Insights / MDX blog, Corporation Tax estimator, UK Tax Calendar, privacy / terms pages, cookie consent, unit and E2E tests. Lighthouse is measured (see Section 14.2) but not yet re-tested on the live domain. The **Compliance** category page exists but has no service pages beneath it yet.

### Open items

| #   | Item                                                                          | Owner          |
| --- | ----------------------------------------------------------------------------- | -------------- |
| O1  | Client approval of direction and colour                                       | Client         |
| O2  | Real contact details, hours, social links                                     | Client         |
| O3  | Real price list for bookable services                                         | Client         |
| O4  | Booking rules (availability, confirmation, refunds)                           | Client         |
| O5  | Branding files, copy, photography, team bios, legal text                      | Client         |
| O6  | Decide Phase 2 scope, price and start date                                    | Client + Usama |
| O7  | Real address and service area (placeholder is in Feltham, outside Spelthorne) | Client         |
| O8  | Real statistics, testimonials, credentials and per-service copy               | Client         |

### Phase 2 at a glance

About **29–40 working days** (6–8 weeks) for one full-stack developer. Work packages, time and the cost template are in [Section 20](#20-phase-2--path-to-production).

---

## Table of Contents

0. [Project Status](#project-status-as-of-14-december-2026)
1. [Executive Summary](#1-executive-summary)
2. [Background & Problem Statement](#2-background--problem-statement)
3. [Goals, Non-Goals & Success Criteria](#3-goals-non-goals--success-criteria)
4. [Scope](#4-scope)
5. [Architecture Overview](#5-architecture-overview)
6. [Technology Stack](#6-technology-stack)
7. [Rendering Strategy](#7-rendering-strategy)
8. [Information Architecture & Route Map](#8-information-architecture--route-map)
9. [Content Model](#9-content-model)
10. [Design System](#10-design-system)
11. [Repository Structure](#11-repository-structure)
12. [Engineering Standards & Workflow](#12-engineering-standards--workflow)
13. [Module Plan (Roadmap)](#13-module-plan-roadmap)
14. [SEO, Performance & Accessibility](#14-seo-performance--accessibility)
15. [Testing & Quality Gates](#15-testing--quality-gates)
16. [Deployment (Vercel)](#16-deployment-vercel)
17. [Client Demo Plan](#17-client-demo-plan)
18. [Risks & Mitigations](#18-risks--mitigations)
19. [Architecture Decision Records](#19-architecture-decision-records)
20. [Phase 2 — Path to Production](#20-phase-2--path-to-production)
21. [Glossary](#21-glossary)
22. [Change Log](#22-change-log)

---

## 1. Executive Summary

BSO Fintax is a UK-based firm of Chartered Certified Accountants serving the Spelthorne / Sunbury-on-Thames area, offering taxation, business advisory, Islamic finance (Zakat), compliance, corporate services and global/UK-market-entry support.

This project delivers a **sample website** that mirrors the firm's service structure with a modern, professional look. It is built with **Next.js** and deployed on **Vercel** so it can be shown to the client immediately via a live URL.

The sample is intentionally **frontend-only**: all content lives in typed local data files / MDX, and interactive features (calculators, forms) run in the browser or are mocked. The goal is to **demonstrate Next.js rendering techniques** (SSG, ISR, SSR, streaming, client islands) and prove the value of a rebuild before any backend or CMS investment.

---

## 2. Background & Problem Statement

### 2.1 Current state (observed on the live site)

| Area            | Observation                                                                                                                                             |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Platform        | WordPress + Elementor                                                                                                                                   |
| Security        | Site shows signs of **spam/SEO injection**: unrelated third-party outbound links and large volumes of unrelated auto-generated articles on the homepage |
| Content quality | Repeated/duplicated text blocks, empty homepage sections, typos in copy and URLs, duplicate "Global" pages                                              |
| SEO             | Locale metadata mismatch (`en_US` for a UK business)                                                                                                    |
| Navigation      | 7 top-level menus with 30+ sub-pages — heavy for a small firm                                                                                           |
| Differentiator  | Islamic Finance / Zakat services are under-emphasised                                                                                                   |

### 2.2 Problem statement

The existing site undermines trust for a financial-services firm. The client needs to see — quickly and concretely — what a clean, fast, secure and well-structured alternative looks like.

### 2.3 Important note on content

**No content, links or articles from the injected/spam sections will be reused.** Only the legitimate service taxonomy (menu structure) informs this build. All copy in the sample is original placeholder copy, and all imagery is original, licensed or generated.

---

## 3. Goals, Non-Goals & Success Criteria

### 3.1 Goals

- **G1** — Deliver a polished, responsive, multi-page site that can be demoed live on a public Vercel URL.
- **G2** — Preserve the client's service taxonomy while simplifying navigation.
- **G3** — Showcase Next.js rendering techniques with a clear, explainable mapping of page → strategy.
- **G4** — Highlight the Islamic Finance / Zakat differentiator.
- **G5** — Achieve excellent Lighthouse, accessibility and SEO scores.
- **G6** — Establish a clean, maintainable codebase that can grow into the production build.

### 3.2 Non-Goals (explicitly out of scope for the sample)

- Database, authentication, admin panel
- Real payments _(email delivery was originally out of scope too; **as built**, three forms now send real email through SMTP — see Section 5)_
- Live CMS integration
- Real client logos, testimonials, staff photos, or legal text (placeholders only)
- Migration of existing WordPress content or DNS cut-over

### 3.3 Success criteria

| Metric                          | Target                                           |
| ------------------------------- | ------------------------------------------------ |
| Lighthouse Performance (mobile) | ≥ 90                                             |
| Lighthouse Accessibility        | ≥ 95                                             |
| Lighthouse Best Practices / SEO | ≥ 95                                             |
| Core Web Vitals                 | LCP < 2.5s, CLS < 0.1, INP < 200ms               |
| Pages implemented               | All routes in the Route Map (Section 8)          |
| TypeScript / ESLint             | Zero errors on CI                                |
| Responsive                      | Verified at 360, 768, 1024, 1440 px              |
| Client demo                     | Runs end-to-end from the live URL without errors |

---

## 4. Scope

### 4.1 In scope

- Marketing pages: Home, About, Services (6 categories, ~30 service pages), Insights (blog), Tools, Contact, Book Consultation
- Three interactive tools (VAT calculator, Corporation Tax estimator, UK Tax Calendar)
- MDX-based Insights with tags and reading time
- Mock contact and booking forms (validated, no submission backend)
- SEO foundation (metadata, sitemap, robots, structured data, OG images)
- Legacy-URL redirect map (demonstrates migration readiness)
- Vercel deployment with preview deployments per PR

### 4.2 Out of scope

See Section 3.2.

### 4.3 Assumptions

- The client has approved the idea of a sample build for demo purposes.
- Branding (logo/colours) is either supplied or a neutral professional palette is used for the demo.
- Tax figures in calculators are **configurable constants** and must be verified against current GOV.UK guidance before any real-world use. Calculators carry a visible disclaimer.

---

## 5. Architecture Overview

```mermaid
flowchart LR
    U[Visitor Browser] -->|HTTPS| E[Vercel Edge Network / CDN]
    E --> S[Static HTML: SSG pages]
    E --> I[ISR pages: cached + revalidated]
    E --> R[SSR page: Tax Calendar]
    S --> C[Client Islands: calculators, forms, menu]
    I --> C
    R --> C
    subgraph Repo [Next.js App - single repository]
      D[(content/ MDX + data/ TS files)]
    end
    D -. build time .-> S
    D -. build + revalidate .-> I
```

**Key principles**

1. **Server Components by default**; Client Components only where interactivity is needed ("islands").
2. **Content as data** — services, FAQs, team, nav, and insights come from typed files; no hard-coded copy inside components.
3. **No database** — content is local typed data. _As built:_ three small server API routes exist purely to send email (see below). Forms are no longer mocked.
4. **Config over code** — tax rates, site metadata and navigation are centralised.

**As built — server side (added in v1.1)**

| Route                         | Used by                         | What it does                                                                                                       |
| ----------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `POST /api/free-consultation` | `/book-free-consultation`       | Validates the booking and emails the team with an `.ics` attachment                                                |
| `POST /api/checkout`          | `/book-an-appointment/checkout` | Test checkout. Emails the team a booking marked **[TEST PAYMENT]**. Receives booking details only, never card data |
| `POST /api/contact`           | `/contact`                      | Validates the enquiry and emails the team; Reply-To is the visitor                                                 |

All three share `src/lib/mail.ts` (server-only): SMTP settings from environment variables, validation regexes, HTML escaping, single-line sanitising to block header injection, and one email layout. Mail always goes to `FREE_CONSULTATION_TO`; the visitor's address is only used as Reply-To, so the site cannot be used to send mail to arbitrary people. Each route has a honeypot field (or, for checkout, no public form of its own) and returns `503` if SMTP is not configured.

---

## 6. Technology Stack

| Layer                | Choice                                                                    | Reason                                                     |
| -------------------- | ------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Framework            | **Next.js (App Router)** — use the latest stable release at project start | Modern rendering model, Vercel-native                      |
| Language             | **TypeScript** (strict)                                                   | Safety, maintainability                                    |
| Styling              | **Tailwind CSS**                                                          | Speed, consistent design tokens                            |
| UI primitives        | **Radix UI / shadcn/ui** (selectively)                                    | Accessible components (dialog, accordion, navigation menu) |
| Icons                | **lucide-react**                                                          | Lightweight, consistent                                    |
| Animation            | **Framer Motion** (sparingly)                                             | Subtle, purposeful motion; respects reduced-motion         |
| Forms                | **react-hook-form + zod**                                                 | Validation without a backend                               |
| Content              | **MDX** (`next-mdx-remote` or `@next/mdx`) + `gray-matter`                | Insights/blog from local files                             |
| Fonts                | `next/font`                                                               | Zero layout shift, self-hosted                             |
| Images               | `next/image`                                                              | Optimisation, lazy loading                                 |
| Linting / formatting | ESLint + Prettier                                                         | Consistent code                                            |
| Git hooks            | Husky + lint-staged + commitlint                                          | Enforce quality on commit                                  |
| Unit tests           | Vitest + Testing Library                                                  | Calculators, utilities, components                         |
| E2E tests            | Playwright                                                                | Critical user journeys                                     |
| Analytics (optional) | Vercel Analytics / Speed Insights                                         | Real-user metrics in the demo                              |
| Hosting              | **Vercel**                                                                | Previews, CDN, zero-config Next.js                         |

**As built (v1.1).** The planned stack was simplified. Actual dependencies: Next.js 16.5, React 19, TypeScript (strict), Tailwind CSS 4, `nodemailer` for email, ESLint + Prettier, Husky + lint-staged + commitlint. Not used: Radix/shadcn, Framer Motion, react-hook-form, zod, MDX, Vitest, Playwright (forms use native validation plus server-side checks; animation is CSS). Fonts load through `next/font`.

> **Verification step (Module 0):** confirm the current stable versions of Next.js, React, Tailwind and shadcn/ui at scaffold time and pin them in `package.json`. Do not rely on versions written in this document.

---

## 7. Rendering Strategy

One of the explicit objectives is to demonstrate rendering techniques. Each page is intentionally mapped to the strategy that best fits it.

| Route                                      | Strategy                                                     | Why                               | What we demonstrate                                   |
| ------------------------------------------ | ------------------------------------------------------------ | --------------------------------- | ----------------------------------------------------- |
| `/`                                        | **SSG** (static)                                             | Content rarely changes, max speed | Static generation, Server Components                  |
| `/about`, `/contact`, `/book-consultation` | **SSG**                                                      | Static content                    | Static + client form island                           |
| `/services`                                | **SSG**                                                      | Category overview                 | Static rendering from data                            |
| `/services/[category]`                     | **SSG** with `generateStaticParams`                          | Known set of categories           | Pre-rendering dynamic routes, `dynamicParams = false` |
| `/services/[category]/[slug]`              | **SSG** with `generateStaticParams`                          | ~30 known service pages           | Nested dynamic SSG, per-page metadata                 |
| `/insights`                                | **ISR** (`revalidate`) + **Suspense streaming** for the list | Frequently updated in real life   | Incremental regeneration, streaming skeletons         |
| `/insights/[slug]`                         | **SSG + ISR**                                                | Articles                          | MDX rendering, `generateMetadata`, JSON-LD `Article`  |
| `/tools/vat-calculator`                    | **SSG shell + Client Component**                             | Pure client interactivity         | Server shell + client island                          |
| `/tools/corporation-tax`                   | **SSG shell + Client Component**                             | Same                              | Same                                                  |
| `/tools/tax-calendar`                      | **SSR** (dynamic, per request)                               | Output depends on _today's date_  | Dynamic rendering without a backend                   |
| `/opengraph-image` (+ per-page)            | **Dynamic OG images** (`ImageResponse`)                      | Social sharing polish             | Metadata file conventions                             |
| `/sitemap.xml`, `/robots.txt`              | **Metadata routes**                                          | SEO                               | Built-in conventions                                  |

**As built:** the service pages (`/services`, `/services/[category]`, `/services/[category]/[slug]`) are statically generated with `generateStaticParams`. Home, About, Contact and the VAT calculator are static with client islands. The home page is a server component (`components/home-page.tsx`) whose interactive parts (`hero-visual`, `stat`, `services-explorer`, `zakat-quick`, `testimonials`) are small client components. `/services` is still one client component. Booking pages use client components that call the API routes in Section 5. Insights, Corporation Tax and Tax Calendar rows above are **not built yet**.

**Honest note on ISR in the sample:** because content is local files, ISR output only changes between deployments. It is configured and documented to prove the pattern; it becomes truly meaningful once a CMS is connected (Phase 2). On-demand revalidation can be shown with a protected `revalidatePath` route if the client wants to see it live — this is an _optional_ extension, not part of the base scope.

**Caching & data rules**

- Prefer Server Components for anything that reads content.
- Mark Client Components with `"use client"` at the lowest possible level.
- Do not fetch from external APIs in the demo (keeps it deterministic and offline-safe).
- Follow the current Next.js caching documentation for the chosen version; verify behaviour of `revalidate`, dynamic APIs and any caching directives at scaffold time.

---

## 8. Information Architecture & Route Map

### 8.1 Simplified navigation (6 items + CTA)

`Services` · `Islamic Finance` · `Global` · `Insights` · `Tools` · `About` — **CTA:** _Book a consultation_

(The original 7-menu structure is regrouped under **Services** with a mega-menu to reduce clutter.)

### 8.2 Route map

```
/                                   Home
/about                              About us
/services                           Services overview
/services/taxation                  Category
  /services/taxation/vat
  /services/taxation/payroll-cis
  /services/taxation/personal-tax
  /services/taxation/corporation-tax
  /services/taxation/cgt
  /services/taxation/property-advisory
  /services/taxation/residency
  /services/taxation/rd-tax-relief
  /services/taxation/mtd
/services/business-advisory         Category
  /services/business-advisory/accounting-bookkeeping
  /services/business-advisory/cfo-services
  /services/business-advisory/due-diligence
  /services/business-advisory/risk-management
  /services/business-advisory/seis-eis
  /services/business-advisory/startups
  /services/business-advisory/cloud-accounting
/services/islamic-finance           Category
  /services/islamic-finance/zakat
/services/compliance                Category
/services/corporate-services        Category
  /services/corporate-services/company-formation
  /services/corporate-services/umbrella-company
  /services/corporate-services/company-restoration
  /services/corporate-services/nominee-director
  /services/corporate-services/corporate-payroll
  /services/corporate-services/ir35
  /services/corporate-services/insolvency
/services/global                    Category
  /services/global/international-expansion
  /services/global/setting-up-in-the-uk
  /services/global/licensed-sponsor-registration
/insights                           Blog list
/insights/[slug]                    Article
/tools/vat-calculator
/tools/corporation-tax
/tools/tax-calendar
/contact
/book-consultation
/privacy-policy                     Placeholder
/terms                              Placeholder
/not-found                          Custom 404
```

**As built route map.** Implemented: `/`, `/about`, `/contact`, `/services`, `/services/[category]` (6), `/services/[category]/[slug]` (27), `/tools/vat-calculator`, `/book-free-consultation`, `/book-an-appointment`, `/book-an-appointment/checkout`, `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, `/twitter-image`, custom 404, and the API routes `/api/free-consultation`, `/api/checkout`, `/api/contact`. Booking is at `/book-an-appointment` (the plan called it `/book-consultation`). Not yet built: `/insights/*`, `/tools/corporation-tax`, `/tools/tax-calendar`, `/privacy-policy`, `/terms`.

> Islamic Finance and Global are **top-level nav items** that link to their category pages, even though they live under `/services/*` — this keeps the URL scheme consistent while giving the differentiators prominence.

### 8.3 Legacy URL redirects

`next.config` will include a `redirects()` map from the current site's URLs to the new ones (e.g. `/taxation/taxation-vat/` → `/services/taxation/vat`). This is documented as a deliverable to show the client that SEO equity is protected on migration.

---

## 9. Content Model

All content is typed. Example interfaces (to be finalised in Module 2):

```ts
// src/types/content.ts
export type CategorySlug =
  | "taxation"
  | "business-advisory"
  | "islamic-finance"
  | "compliance"
  | "corporate-services"
  | "global";

export interface ServiceCategory {
  slug: CategorySlug;
  title: string;
  summary: string;
  icon: string; // lucide icon name
  image: string; // /public path
  order: number;
}

export interface Service {
  slug: string;
  category: CategorySlug;
  title: string;
  summary: string; // 1–2 sentences, used on cards + meta description
  intro: string;
  whoItsFor: string[];
  whatWeDo: string[];
  process: { step: string; detail: string }[];
  faqs: { q: string; a: string }[];
  related: string[]; // service slugs
}

export interface InsightFrontmatter {
  title: string;
  slug: string;
  excerpt: string;
  date: string; // ISO
  updated?: string;
  tags: string[];
  author: string;
  cover?: string;
}

export interface SiteConfig {
  name: string;
  legalName: string;
  url: string;
  locale: "en-GB";
  address: {
    street: string;
    locality: string;
    postcode: string;
    country: "GB";
  };
  phone: string;
  email: string;
  social: { label: string; href: string }[];
}
```

**Content locations**

```
src/data/site.ts            Site-wide config
src/data/navigation.ts      Nav + mega-menu
src/data/categories.ts      Service categories
src/data/services/*.ts      One file per category (array of Service)
src/data/faqs.ts            Shared FAQs
src/data/tax-config.ts      Tax rates/thresholds (configurable, dated)
content/insights/*.mdx      Articles with frontmatter
```

**Content rules**

- All copy is original, professional, UK English (`en-GB`).
- Every tax figure lives in `tax-config.ts` with a `taxYear` and `lastReviewed` field.
- No claims of guarantees; calculators and articles carry a "general information, not advice" disclaimer.

---

## 10. Design System

### 10.1 Design principles

1. **Trustworthy** — calm, structured, conservative layout appropriate for finance.
2. **Clear** — strong hierarchy, generous whitespace, readable type.
3. **Fast** — minimal JS, optimised images, no heavy decorative effects.
4. **Accessible** — WCAG 2.2 AA as the baseline.

### 10.2 Tokens (initial proposal — confirm with client branding)

| Token                     | Proposal                                                                             |
| ------------------------- | ------------------------------------------------------------------------------------ |
| Primary                   | Deep navy                                                                            |
| Accent                    | Muted emerald/teal (also nods to the Islamic Finance offering without being clichéd) |
| Neutral                   | Slate scale                                                                          |
| Success / Warning / Error | Standard semantic set, AA-contrast verified                                          |
| Typography                | One serif for headings + one sans for body via `next/font`                           |
| Radius / Shadow           | Small radius, soft shadows                                                           |
| Breakpoints               | Tailwind defaults                                                                    |

Tokens are defined as CSS variables + Tailwind theme extension so a re-brand is a single-file change.

### 10.3 Component inventory

**Layout:** `Header`, `MegaMenu`, `MobileNav`, `Footer`, `Container`, `Section`, `Breadcrumbs`
**Content:** `Hero`, `ServiceCard`, `CategoryGrid`, `StatsStrip`, `ProcessSteps`, `FAQAccordion`, `CTABanner`, `TestimonialSlider` (placeholder), `TeamGrid`, `LogoCloud`, `ArticleCard`, `Prose` (MDX styles)
**Interactive:** `ContactForm`, `BookingForm`, `VatCalculator`, `CorpTaxEstimator`, `TaxCalendarList`, `ThemeToggle` (optional)
**Utility:** `SEO/JsonLd`, `Disclaimer`, `Skeleton`, `ScrollToTop`

### 10.4 Motion & imagery

- Motion is subtle (fade/slide on enter), always honours `prefers-reduced-motion`.
- Imagery: original/licensed or illustrative SVGs. Record the source/licence of every image in `docs/ASSETS.md`.

---

## 11. Repository Structure

> **As built:** the repository root holds `README.md`, `docs/` and `.github/`; the Next.js app lives in `bso-client/`. The tree below is the original plan, so paths such as `src/data/*`, `content/insights/` and `tests/` do not exist yet. Content currently lives in `bso-client/src/lib/` (`services.ts`, `service-details.ts`, `content.ts`, `site.ts`).

```
bsofintax/
├─ .github/
│  ├─ workflows/ci.yml
│  └─ PULL_REQUEST_TEMPLATE.md
├─ .husky/
├─ content/
│  └─ insights/*.mdx
├─ docs/
│  ├─ PROJECT_DOCUMENTATION.md      ← this file
│  ├─ ASSETS.md
│  ├─ DECISIONS.md                  (ADR log)
│  └─ DEMO_SCRIPT.md
├─ public/
│  ├─ images/
│  └─ favicon + icons
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx
│  │  ├─ page.tsx
│  │  ├─ about/page.tsx
│  │  ├─ contact/page.tsx
│  │  ├─ book-consultation/page.tsx
│  │  ├─ services/
│  │  │  ├─ page.tsx
│  │  │  └─ [category]/
│  │  │     ├─ page.tsx
│  │  │     └─ [slug]/page.tsx
│  │  ├─ insights/
│  │  │  ├─ page.tsx
│  │  │  └─ [slug]/page.tsx
│  │  ├─ tools/
│  │  │  ├─ vat-calculator/page.tsx
│  │  │  ├─ corporation-tax/page.tsx
│  │  │  └─ tax-calendar/page.tsx
│  │  ├─ opengraph-image.tsx
│  │  ├─ sitemap.ts
│  │  ├─ robots.ts
│  │  └─ not-found.tsx
│  ├─ components/
│  │  ├─ layout/
│  │  ├─ sections/
│  │  ├─ ui/
│  │  ├─ tools/
│  │  └─ seo/
│  ├─ data/
│  ├─ lib/
│  │  ├─ content.ts       (MDX/frontmatter loaders)
│  │  ├─ tax.ts           (pure calculation functions)
│  │  ├─ dates.ts         (tax calendar helpers)
│  │  └─ utils.ts
│  ├─ types/
│  └─ styles/
├─ tests/
│  ├─ unit/
│  └─ e2e/
├─ .env.example
├─ .eslintrc / eslint.config
├─ .prettierrc
├─ commitlint.config.js
├─ next.config.ts
├─ tailwind.config.ts (if applicable to the Tailwind version)
├─ tsconfig.json
└─ README.md
```

**Conventions**

- Path alias `@/` → `src/`.
- Components: PascalCase files, one component per file, co-locate tests when small.
- Business logic (tax maths, date logic) lives in `lib/` as **pure functions** so it is unit-testable.
- No logic inside page files beyond data loading and composition.

---

## 12. Engineering Standards & Workflow

### 12.1 Branching

- `main` — always deployable; production-style Vercel deployment.
- `develop` _(optional)_ — integration branch.
- `feat/<module>-<short-name>`, `fix/<short-name>`, `chore/<short-name>`, `docs/<short-name>`.

### 12.2 Commits (Conventional Commits)

```
feat(home): add hero and category grid
fix(nav): correct mobile menu focus trap
docs: update route map
chore(deps): bump tailwind
```

### 12.3 Pull requests

Every PR uses the template and must include: summary, screenshots (desktop + mobile) for UI changes, linked module/task, checklist (below). Vercel generates a **Preview URL per PR** — reviewers verify there.

### 12.4 Definition of Done (per task)

- [ ] Matches the module's acceptance criteria
- [ ] TypeScript strict passes, ESLint + Prettier clean
- [ ] Responsive at 360 / 768 / 1024 / 1440
- [ ] Keyboard navigable, visible focus, semantic HTML, alt text
- [ ] No console errors/warnings
- [ ] Metadata (title, description, OG) present for new pages
- [ ] Unit/E2E tests added or updated where applicable
- [ ] Documentation updated (this file / ADR / README)
- [ ] Preview deployment verified

### 12.5 Environment variables

**As built (v1.1):** the email routes need SMTP settings. They live in `bso-client/.env` locally and in Vercel → Settings → Environment Variables when deployed.

| Variable               | Secret? | Purpose                                                                        |
| ---------------------- | ------- | ------------------------------------------------------------------------------ |
| `SMTP_HOST`            | Yes     | Mail server address                                                            |
| `SMTP_PORT`            | No      | Mail server port (default 587; 465 uses TLS)                                   |
| `SMTP_USER`            | Yes     | Mail account username                                                          |
| `SMTP_PASS`            | **Yes** | Mail account password (use an app password)                                    |
| `MAIL_FROM`            | No      | Sender shown on emails (optional, defaults to `SMTP_USER`)                     |
| `FREE_CONSULTATION_TO` | Yes     | Inbox that receives free bookings, test-payment bookings and contact enquiries |
| `NEXT_PUBLIC_SITE_URL` | No      | Public site URL. The only variable that is exposed to the browser              |
| `ALLOW_INDEXING`       | No      | `true` lets search engines index the site. Production only, at launch          |

**Rules**

- Never commit secrets. `.env*` is git-ignored (except `.env.example`, which documents every variable with fake values).
- Never give a secret the `NEXT_PUBLIC_` prefix: those values are copied into the browser bundle. All SMTP variables are read only in server code (`lib/mail.ts` and the API routes).
- In Vercel, set variables for **Production**; add **Preview** only if previews should send mail (use a test inbox for `FREE_CONSULTATION_TO` there). Mark `SMTP_PASS` as **Sensitive**. Redeploy after any change.
- If a secret is ever committed or shared, rotate it immediately; deleting the file is not enough.
- `ALLOW_INDEXING` is read at build time (pages are static), so redeploy after changing it. Never set it for Preview.
- Missing SMTP variables do not crash the build; the API routes return `503` and log a clear message.

---

## 13. Module Plan (Roadmap)

Estimates assume one full-stack developer. Each module ends with a **demoable increment** and a merged PR.

### Module 0 — Project Setup & Governance _(0.5 day)_

**Deliverables:** repo `bsofintax`, Next.js + TS + Tailwind scaffold, ESLint/Prettier, Husky/lint-staged/commitlint, folder structure, `README`, `docs/`, CI workflow (lint + typecheck + build), first Vercel deployment connected.
**Acceptance:** empty-shell site is live on a Vercel URL; CI is green; PRs create previews.

### Module 1 — Design System & Layout _(1 day)_

**Deliverables:** tokens, fonts, `Container/Section`, `Header` + `MegaMenu` + `MobileNav`, `Footer`, base UI components (button, card, badge, accordion), 404 page.
**Acceptance:** nav works with keyboard + touch; layout consistent on all breakpoints.

### Module 2 — Content Model & Data Layer _(1 day)_

**Deliverables:** TypeScript types, `site`, `navigation`, `categories`, all `services` data (placeholder copy), `tax-config`, content loaders in `lib/`.
**Acceptance:** all 6 categories and ~30 services load from typed data with no `any`.

### Module 3 — Homepage _(1.5 days)_

**Sections:** Hero (value prop + CTA) → trust strip → services grid → "Who we serve" → Islamic Finance spotlight → process/why-us → stats → testimonials (placeholder) → insights teaser → CTA banner.
**Acceptance:** fully static, LCP image optimised, all sections populated (no empty headings).

### Module 4 — Services Pages _(2 days)_

**Deliverables:** `/services` overview, category template, service detail template (intro, who it's for, what we do, process, FAQ, related, CTA), `generateStaticParams`, `generateMetadata`, FAQ JSON-LD, breadcrumbs.
**Acceptance:** every route in Section 8 pre-renders at build; unknown slugs 404.

### Module 5 — About, Contact & Booking _(1 day)_

**Deliverables:** About page, Contact page (details + map placeholder), Contact form and Booking form with zod validation and mocked success state, accessible error handling.
**Acceptance:** validation messages are clear; form is keyboard/screen-reader friendly; clearly labelled as a demo submission.

### Module 6 — Insights (MDX + ISR) _(1.5 days)_

**Deliverables:** 6–8 sample articles, list page with tag filter + search (client-side), article page with TOC, reading time, share links, related articles, `Article` JSON-LD, `revalidate` configured, Suspense streaming on the list.
**Acceptance:** articles render from MDX; ISR config documented; metadata correct.

### Module 7 — Interactive Tools _(1.5 days)_

**Deliverables:** VAT calculator, Corporation Tax estimator (client islands, pure logic in `lib/tax.ts` with unit tests), UK Tax Calendar (SSR, date-driven), shared `Disclaimer` component.
**Acceptance:** calculators match unit-test expectations; calendar visibly changes with the request date; disclaimers present.

### Module 8 — SEO, Performance & Accessibility _(1 day)_

**Deliverables:** `sitemap.ts`, `robots.ts`, canonical URLs, OG images, `LocalBusiness` / `AccountingService` + `Organization` JSON-LD, legacy-redirect map, image audit, font audit, bundle analysis, a11y audit (axe), Lighthouse pass.
**Acceptance:** targets in Section 3.3 met.

### Module 9 — QA & Testing _(1 day)_

**Deliverables:** Vitest suites (tax logic, utils), Playwright journeys (home → service → contact; nav on mobile; calculators; 404), cross-browser spot check (Chrome, Safari, Firefox), mobile device check.
**Acceptance:** CI runs tests; no blocker defects open.

### Module 10 — Deployment & Release _(0.5 day)_

**Deliverables:** production Vercel project, environment variables, custom demo domain/subdomain (optional), analytics (optional), `noindex` safeguard for the demo, release tag `v1.0.0`.
**Acceptance:** public URL stable; demo site is **not indexed** by search engines.

### Module 11 — Client Demo & Handover _(0.5 day)_

**Deliverables:** `DEMO_SCRIPT.md`, walkthrough, feedback capture sheet, Phase 2 proposal outline.
**Acceptance:** dry-run completed with no issues.

**Indicative total:** ~12 working days. Modules 3–7 can be parallelised if more than one developer joins.

```mermaid
gantt
    dateFormat  YYYY-MM-DD
    title BSO Fintax Sample — Indicative Timeline
    section Foundation
    M0 Setup           :m0, 2026-01-01, 1d
    M1 Design System   :m1, after m0, 1d
    M2 Content Model   :m2, after m1, 1d
    section Build
    M3 Homepage        :m3, after m2, 2d
    M4 Services        :m4, after m3, 2d
    M5 About/Contact   :m5, after m4, 1d
    M6 Insights        :m6, after m5, 2d
    M7 Tools           :m7, after m6, 2d
    section Finish
    M8 SEO/Perf/A11y   :m8, after m7, 1d
    M9 QA              :m9, after m8, 1d
    M10 Deploy         :m10, after m9, 1d
    M11 Demo           :m11, after m10, 1d
```

_(Dates are placeholders — replace with the real start date.)_

---

## 14. SEO, Performance & Accessibility

### 14.1 SEO

- Unique `title` + `description` per page via the Metadata API; `metadataBase` set from `NEXT_PUBLIC_SITE_URL`.
- `lang="en-GB"`, `og:locale = en_GB`.
- Canonical URLs, `sitemap.xml`, `robots.txt`.
- JSON-LD: `Organization`, `AccountingService`/`LocalBusiness`, `BreadcrumbList`, `FAQPage`, `Article`.
- Clean, human-readable URLs and a documented redirect map from legacy URLs.
- **Demo safeguard:** while this is a sample, set `robots: { index: false, follow: false }` and send `X-Robots-Tag: noindex` so the demo doesn't compete with the client's real domain. Remove this only at real launch.

**As built (v1.2).** `lib/seo.ts` holds the `ALLOW_INDEXING` switch and `buildMetadata()`, which sets title, description, canonical, Open Graph and Twitter tags for each page. Copy for the 6 categories and 27 services is in `lib/seo-copy.ts`. `lib/structured-data.ts` builds `AccountingService`, `WebSite`, `BreadcrumbList` and `Service` markup from `lib/site.ts`, rendered by `components/json-ld.tsx`. `sitemap.ts` lists 38 indexable URLs. Booking, free-consultation and checkout pages are `noindex`. `FAQPage` markup is deliberately not used and review markup waits for real reviews. Legacy URLs are redirected from `lib/legacy-redirects.ts` (see ADR-013). The home page declares its own canonical in `app/page.tsx`. Still open: a canonical tag for `/services` (a client component) and the launch checklist in [`SEO_STRATEGY.md`](SEO_STRATEGY.md).

### 14.2 Performance

- Server Components by default; minimal client JS.
- `next/image` with explicit sizes; hero image `priority`.
- `next/font` self-hosted fonts with `display: swap`.
- Dynamic-import heavy client widgets below the fold.
- Avoid third-party scripts in the demo.
- Budget: initial JS per route kept small; track with bundle analyzer.

**As built (v1.3).** The hero image is served with `next/image` (`priority`, responsive `sizes`, AVIF/WebP, Unsplash allowed in `next.config.ts`). The home page is a server component, so only the small interactive parts ship JavaScript. Measured on 15 December 2026 (mobile, home page): Performance 65 to 95, LCP 4.6 s to 2.9 s, TBT 720 ms to 70 ms; Accessibility 97, Best Practices 100, SEO 100 in live mode. The Vercel demo scores 93 for Performance, and its SEO 69 is only the intentional `noindex`. Reports: `npm run report:lighthouse` and `npm run report:pagespeed`, plus a Lighthouse workflow on pull requests (warnings only). Details and history are in [`SEO_TOOLS_AND_REPORTS.md`](SEO_TOOLS_AND_REPORTS.md). Still open: touch targets that are too small (Accessibility 97), and re-testing on the live domain. `/services` is still a client component.

### 14.3 Accessibility (WCAG 2.2 AA)

- Semantic landmarks, one `h1` per page, logical heading order.
- Colour contrast verified for all tokens.
- Visible focus states, skip-to-content link, focus-trapped mobile menu and dialogs.
- Forms: associated labels, `aria-describedby` for errors, error summary.
- Motion respects `prefers-reduced-motion`.
- All images have meaningful `alt` (or empty alt if decorative).

---

## 15. Testing & Quality Gates

| Level           | Tooling                   | Scope                                                    |
| --------------- | ------------------------- | -------------------------------------------------------- |
| Static analysis | TypeScript strict, ESLint | Every commit (lint-staged) + CI                          |
| Unit            | Vitest                    | `lib/tax.ts`, `lib/dates.ts`, content loaders, utilities |
| Component       | Testing Library           | Forms, FAQ accordion, calculators                        |
| E2E             | Playwright                | Critical journeys on Chromium (+ WebKit/Firefox smoke)   |
| Accessibility   | `axe` (Playwright)        | Key pages                                                |
| Performance     | Lighthouse (manual or CI) | Home, a service page, an article                         |
| Visual check    | Manual on Vercel Preview  | Each PR                                                  |

**CI pipeline (GitHub Actions):** install → lint → typecheck → unit tests → build → (optional) Playwright against preview.
**Merge rule:** CI must be green and the Preview verified before merging into `main`.

---

## 16. Deployment (Vercel)

1. Push the repo to GitHub (`bsofintax`).
2. Import the repo in Vercel; framework is auto-detected as Next.js.
3. Set environment variable `NEXT_PUBLIC_SITE_URL` for Production and Preview.
4. Enable Preview Deployments for every PR; protect `main`.
5. (Optional) Attach a demo subdomain; enable Vercel Analytics / Speed Insights.
6. Confirm the `noindex` safeguard is active in all environments.
7. Tag a release (`v1.0.0`) after the Module 10 checklist passes.

**Release checklist**

- [ ] Build passes on Vercel
- [ ] All routes load (smoke test) and 404 works
- [ ] Lighthouse targets met
- [ ] Forms show demo-mode messaging
- [ ] Disclaimers visible on tools and articles
- [ ] `noindex` verified
- [ ] No placeholder text such as "lorem ipsum" visible
- [ ] Open Graph preview checked

---

## 17. Client Demo Plan

**Suggested 15-minute flow**

1. **Context (1 min)** — what we observed on the current site and why a rebuild matters (keep it factual and constructive).
2. **Home (2 min)** — clarity, speed, structure.
3. **Navigation & services (3 min)** — simplified mega-menu; open a service page; show FAQs and related services.
4. **Islamic Finance spotlight (2 min)** — highlight the differentiator.
5. **Tools (3 min)** — VAT calculator; Tax Calendar (explain it is computed per request).
6. **Insights (1 min)** — MDX articles, tags, search.
7. **Behind the scenes (2 min)** — Lighthouse scores, mobile view, preview deployments.
8. **Next steps (1 min)** — Phase 2 options.

**Feedback capture:** branding, tone, missing services, preferred CTA, must-have integrations (booking, chat, CRM).

---

## 18. Risks & Mitigations

| #   | Risk                                                 | Likelihood | Impact | Mitigation                                                                                |
| --- | ---------------------------------------------------- | ---------- | ------ | ----------------------------------------------------------------------------------------- |
| R1  | Scope creep (backend features requested mid-build)   | Medium     | High   | Non-goals documented; park requests in Phase 2 backlog                                    |
| R2  | Tax figures shown are outdated or wrong              | Medium     | High   | Config file with dates, visible disclaimer, verify against GOV.UK, "not advice" labelling |
| R3  | Copying client assets/content without permission     | Low        | High   | Original copy and licensed imagery only; log in `ASSETS.md`                               |
| R4  | Spam/hacked content accidentally reused              | Low        | High   | Content written from scratch; never copy from the live site                               |
| R5  | Demo indexed by search engines                       | Medium     | Medium | `noindex` + `X-Robots-Tag` until real launch                                              |
| R6  | Framework/version drift (Next.js, Tailwind)          | Medium     | Medium | Pin versions; verify docs at scaffold time; record in ADR                                 |
| R7  | Performance regressions from heavy imagery/animation | Medium     | Medium | Image budget, Lighthouse in review, reduced-motion support                                |
| R8  | Accessibility gaps                                   | Medium     | Medium | Radix primitives, axe checks, keyboard testing in DoD                                     |
| R9  | Timeline slip                                        | Medium     | Medium | Modules each produce a demoable increment; cut Tools/ISR extras first                     |

---

## 19. Architecture Decision Records

Short log; full entries are kept in `docs/DECISIONS.md`.

| ADR     | Decision                                                                                                                                                                                                                                                                   | Status                               |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| ADR-001 | Use Next.js App Router with TypeScript                                                                                                                                                                                                                                     | Accepted                             |
| ADR-002 | Frontend-only; content in typed files + MDX                                                                                                                                                                                                                                | Accepted                             |
| ADR-003 | `/services/[category]/[slug]` URL scheme, with a legacy redirect map                                                                                                                                                                                                       | Accepted                             |
| ADR-004 | Tailwind CSS + Radix/shadcn primitives                                                                                                                                                                                                                                     | Accepted                             |
| ADR-005 | Forms are mocked with zod validation; no submission backend in the sample                                                                                                                                                                                                  | Accepted                             |
| ADR-006 | Tax Calendar uses SSR purely to demonstrate dynamic rendering                                                                                                                                                                                                              | Accepted                             |
| ADR-007 | `noindex` on the demo deployment                                                                                                                                                                                                                                           | Accepted                             |
| ADR-008 | Tax rates centralised in `tax-config.ts` with review dates                                                                                                                                                                                                                 | Accepted _(not yet implemented)_     |
| ADR-009 | Superseding ADR-005: forms send real email through SMTP (`nodemailer`) from three Next.js route handlers; all mail goes to one team inbox and the visitor's address is Reply-To only                                                                                       | Accepted (v1.1)                      |
| ADR-010 | Checkout is a test checkout: only the `4242` test card is accepted, card fields never leave the browser, any other card is cleared and the visitor is sent to `/contact`, and the team is emailed a booking marked `[TEST PAYMENT]`                                        | Accepted (v1.1), replaced in Phase 2 |
| ADR-011 | `typecheck` runs `next typegen` first, because `LayoutProps` is generated and a fresh CI checkout does not have it                                                                                                                                                         | Accepted (v1.1)                      |
| ADR-012 | Indexing is off unless `ALLOW_INDEXING=true` (Production only). One switch drives the meta tag, `X-Robots-Tag` header and `robots.txt`. Replaces the fixed `noindex` of ADR-007 at launch                                                                                  | Accepted (v1.2)                      |
| ADR-013 | Old WordPress URLs redirect with 308 from `next.config.ts` (data in `lib/legacy-redirects.ts`). `skipTrailingSlashRedirect` is on so old trailing-slash URLs take one hop; canonical tags cover the duplicate `/x` and `/x/`. Spam URLs on the old site are not redirected | Accepted (v1.2)                      |

---

## 20. Phase 2 — Path to Production

If the client approves the direction:

### 20.1 Work packages, time and cost

Estimates are in **working days for one full-stack developer**. They are indicative and are confirmed once the client's open items (O1–O6) are answered. **Cost = days × the agreed daily rate**; fill the cost column when the rate is agreed.

| #   | Work package              | Deliverables                                                                                                                         | Time                                 | Cost      |
| --- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------ | --------- |
| 1   | Real payments             | Payment provider checkout (e.g. Stripe), webhooks, payment confirmation, customer receipt and confirmation emails, refund handling   | 4–6 days                             | £____     |
| 2   | Real booking system       | Database, availability managed by the firm, double-booking protection, calendar invites to both sides, cancellation/reschedule rules | 5–7 days                             | £____     |
| 3   | Content management        | Headless CMS (or admin area) so staff edit services, prices, FAQs and copy                                                           | 5–8 days                             | £____     |
| 4   | Insights (blog)           | Article list, tags, search, article pages, `Article` structured data                                                                 | 3–4 days                             | £____     |
| 5   | More tools                | Corporation Tax estimator, UK Tax Calendar (rates in a dated config file)                                                            | 3 days                               | £____     |
| 6   | Legal and compliance      | Privacy policy, terms, cookie consent, accessibility statement                                                                       | 2 days                               | £____     |
| 7   | SEO and migration prep    | Real address and copy in the markup, Search Console, remove `noindex` at launch (foundation and redirect map built in v1.2)          | 2–3 days                             | £____     |
| 8   | Testing and accessibility | Vitest + Playwright suites, axe audit, Lighthouse report, cross-browser and mobile checks                                            | 3 days                               | £____     |
| 9   | Security hardening        | Rate limiting, bot protection (e.g. Turnstile), security headers / CSP, dependency scanning                                          | 1–2 days                             | £____     |
| 10  | Launch                    | Domain cut-over, Search Console, monitoring and error tracking, handover and training                                                | 1–2 days                             | £____     |
|     | **Total**                 |                                                                                                                                      | **≈ 29–40 working days (6–8 weeks)** | **£____** |

**Suggested order.** Stage A: packages 1, 2 and 9 (the site can take real bookings and payments). Stage B: 3, 4 and 5 (staff can run the content). Stage C: 6, 7, 8 and 10 (launch readiness). Each stage ends with a demoable, approvable increment. Packages 3–5 can run in parallel with a second developer.

**Optional, quoted separately:** client portal (login and document upload).

**Running costs after launch** (third parties, confirmed at the time): hosting, domain, payment provider fees, email service, database hosting, and the CMS plan if applicable.

**Assumptions:** the client answers open items promptly; copy, photography and legal text are supplied by the client; one round of feedback per stage; changes beyond the agreed scope are estimated separately.

### 20.2 Approval flow

1. Client reviews the live demo and sends feedback.
2. Agreed changes are applied to the demo.
3. Client approves scope, price and timeline in writing.
4. Phase 2 begins with Stage A.

### 20.3 Recommendations by area

| Area          | Recommendation                                                                                                                                               |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| CMS           | Headless CMS (e.g. Sanity, Contentful, Strapi) or headless WordPress so staff can edit content — this also makes ISR / on-demand revalidation truly valuable |
| Forms         | Server Actions or a provider (e.g. Resend/Formspree) with spam protection and rate limiting                                                                  |
| Booking       | Calendly/Cal.com embed or a custom scheduler                                                                                                                 |
| Live chat     | Replace "Chat Now" with a vetted provider                                                                                                                    |
| Client portal | Auth + document upload (separate scoped project)                                                                                                             |
| Compliance    | Cookie consent, privacy policy, terms, accessibility statement, ICO registration details                                                                     |
| Security      | Security headers/CSP, dependency scanning, WAF as needed                                                                                                     |
| Migration     | Domain cut-over plan, redirect map execution, Search Console verification and re-submission                                                                  |
| Monitoring    | Vercel Analytics, uptime monitoring, error tracking                                                                                                          |
| Content       | Real photography, testimonials, team bios, case studies, professionally reviewed copy                                                                        |

---

## 21. Glossary

| Term              | Meaning                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------ |
| **SSG**           | Static Site Generation — pages built at build time                                         |
| **ISR**           | Incremental Static Regeneration — static pages refreshed after a set interval or on demand |
| **SSR**           | Server-Side Rendering — page rendered per request                                          |
| **RSC**           | React Server Components                                                                    |
| **Client island** | A small interactive Client Component inside a mostly server-rendered page                  |
| **MDX**           | Markdown with embedded React components                                                    |
| **ADR**           | Architecture Decision Record                                                               |
| **MTD**           | Making Tax Digital (UK)                                                                    |
| **CIS**           | Construction Industry Scheme (UK)                                                          |
| **IR35**          | UK off-payroll working rules                                                               |
| **SEIS / EIS**    | UK start-up investment tax relief schemes                                                  |
| **Zakat**         | Annual obligatory charitable giving in Islam; calculated on eligible wealth                |
| **DoD**           | Definition of Done                                                                         |

---

## 22. Change Log

| Version | Date             | Author | Notes                                                                                                                                                                                                                                                                                                                                                                                       |
| ------- | ---------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.0     | _fill on commit_ | Usama  | Initial documentation: scope, architecture, rendering strategy, modules, standards                                                                                                                                                                                                                                                                                                          |
| 1.1     | 9 Dec 2026       | Usama  | Added Project Status. Documented as-built stack, routes and server side (email API routes, shared `lib/mail.ts`). Test checkout behaviour. Environment variables and secret-handling rules. ADR-009 to ADR-011. Phase 2 work packages with time estimates and cost template. Fixed CI typecheck                                                                                             |
| 1.2     | 14 Dec 2026      | Usama  | Built the SEO foundation: metadata helper, `ALLOW_INDEXING` launch switch, titles and descriptions, canonicals, Open Graph images, `sitemap.xml`, JSON-LD, noindex on booking pages. Added `SEO_STRATEGY.md`. Legacy redirect map. ADR-012 and ADR-013. Status, routes and env tables updated                                                                                               |
| 1.3     | 15 Dec 2026      | Usama  | Performance and reports. Hero served with `next/image`; home page made a server component with small client islands (mobile Lighthouse 65 to 95). Added Lighthouse CI, PageSpeed Insights and summary scripts, a Lighthouse PR workflow and `SEO_TOOLS_AND_REPORTS.md`. Added `SEO_REPORT.md` and the SEO audit script. Home page canonical added. Status, Section 3 and Section 14 updated |

---

_This document is a living artefact. Update it in the same PR as any change that affects scope, architecture, routes, or standards._

# Getting started

This guide takes you from a fresh machine to a running copy of the BSO Fintax website, and explains how to work on it day to day.

The website is a Next.js app that lives in the `bso-client` folder. Everything below is run from that folder unless it says otherwise.

## 1. What you need

- **Node.js 22** (the same version the CI uses). Check with `node -v`. Download it from https://nodejs.org or use a version manager such as nvm.
- **npm** (comes with Node.js). Check with `npm -v`.
- **Git**. Check with `git --version`.
- A code editor. VS Code is recommended, with the ESLint and Prettier extensions.

## 2. Get the code

```bash
git clone https://github.com/UsamaIsrarDev/bsofintax.git
cd bsofintax/bso-client
```

## 3. Install dependencies

```bash
npm install
```

This also installs the Git hooks (Husky). They run automatically when you commit, see section 8.

## 4. Set up environment variables

Copy the example file and fill in your own values:

```bash
# macOS, Linux, Git Bash
cp .env.example .env

# Windows Command Prompt
copy .env.example .env
```

What each variable does:

- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`: the mail server used to send booking, checkout and contact emails. Use an app password, not your normal password.
- `MAIL_FROM`: the sender shown on emails. Optional, defaults to `SMTP_USER`.
- `FREE_CONSULTATION_TO`: the inbox that receives every booking, test payment and enquiry.
- `NEXT_PUBLIC_SITE_URL`: the public address of the site. Defaults to `http://localhost:3000`.
- `ALLOW_INDEXING`: the launch switch for search engines. Leave it unset (or anything but `true`) locally, on the demo and on previews, so the site stays hidden. Set it to `true` only on the Vercel **Production** environment at launch.

Good to know:

- You can run the site without any email settings. Pages work normally, but the booking, checkout and contact forms return a `503 Email is not configured` error when submitted.
- Never commit `.env`. It is ignored by Git on purpose. Only `.env.example` (fake values) is committed.
- Never put `NEXT_PUBLIC_` in front of a secret. Those values are copied into the browser.

## 5. Run the site

```bash
npm run dev
```

Open http://localhost:3000. The page reloads when you save a file.

To check the production build locally:

```bash
npm run build
npm start
```

## 6. Commands you will use

- `npm run dev`: start the development server.
- `npm run build`: create the production build.
- `npm start`: run the production build.
- `npm run lint`: check the code with ESLint. `npm run lint:fix` fixes what it can.
- `npm run typecheck`: generate Next.js route types and run TypeScript.
- `npm run format:check`: check formatting with Prettier. `npm run format` fixes it.
- `npm run seo:audit`: check titles, canonicals, redirects and structured data on a running site.
- `npm run report:lighthouse`: build the site in live mode, run Lighthouse on 6 key pages and write a summary table. Add `:desktop` for desktop. Needs Chrome and Node 22.19 or newer. Stop `npm run dev` first, because it uses port 3000.
- `npm run report:pagespeed -- https://your-site`: run Google's PageSpeed Insights on a public URL. Add `--all` to test every page in the sitemap.

Reports are written to `reports/`, which Git ignores. See [`docs/SEO_TOOLS_AND_REPORTS.md`](docs/SEO_TOOLS_AND_REPORTS.md) for how to read them.

Before you push, run lint, typecheck and format:check. The CI runs the same three, plus the build.

## 7. Where things are

Inside `bso-client/src`:

- `app/`: the pages and API routes. Each folder is a URL: `about`, `contact`, `services`, `book-an-appointment`, `book-free-consultation`, `tools/vat-calculator`. `app/api/` holds the three email routes (`checkout`, `contact`, `free-consultation`). `app/globals.css` holds the colours, fonts and animations.
- `components/`: reusable UI. The header (`header-simple`), the footer, the scroll reveal wrapper, the contact form, the VAT calculator and the illustrations. `home-page.tsx` is a server component that builds the home page. Only its interactive parts are small client components: `hero-visual`, `stat`, `services-explorer`, `zakat-quick` and `testimonials`. Keep new home page sections on the server unless they really need state. `components/booking/` holds the calendar and the booking, free consultation and checkout wizards.
- `lib/`: content and helpers. No React in here.
- `hooks/`: small React hooks (scroll reveal, count-up, header menus, and so on).

`bso-client/scripts` holds the SEO audit, the PageSpeed Insights report and the Lighthouse summary scripts. `bso-client/lighthouserc.json` configures Lighthouse CI.

`bso-client/public/brand` holds the logo files.

## 8. Changing content

Most text changes do not need any component work:

- `lib/site.ts`: firm name, tagline, phone, email, address, opening hours and social links. The values there are placeholders until the firm supplies its own.
- `lib/services.ts` and `lib/service-details.ts`: the service categories and the text on each service page.
- `lib/content.ts`: copy for the home, about, contact, services and VAT calculator pages (why us, sectors, key dates, team, FAQs, VAT rates and the footer text).
- `lib/booking.ts`: bookable services, prices (the placeholder price is set here), consultation modes and the calendar date helpers. `lib/payment.ts` holds the demo checkout card helpers and the test card (no real payments are taken).

The brand colour is green and is set in `app/globals.css`. The site uses one flat style (`data-style="simple"` in `app/layout.tsx`) with a light fade-in when sections scroll into view (`.reveal` in `app/globals.css`).

## 9. Working with Git

Do your work on a branch, not on `main`:

```bash
git switch -c feat/short-description
```

Use a prefix that matches the change: `feat/`, `fix/`, `chore/`, `docs/`.

When you commit, two checks run automatically:

- **pre-commit** runs ESLint and Prettier on the files you staged and fixes what it can.
- **commit-msg** checks your message with commitlint. It must follow the Conventional Commits format:

```bash
git commit -m "fix: short summary of the change" -m "Optional detail. Keep each line under 100 characters."
```

Allowed types include `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci` and `chore`.

Then push and open a pull request into `main`:

```bash
git push -u origin feat/short-description
```

GitHub Actions (`.github/workflows/ci.yml`) runs `npm ci`, lint, typecheck, format check and build on every push to `main` and on every pull request. Fix any failure before merging.

A second workflow (`.github/workflows/lighthouse.yml`) runs Lighthouse on pull requests that touch `bso-client/` and attaches the reports to the run as a download called `lighthouse-reports`. Its score thresholds only warn, so it never blocks a merge. Scores move by a few points between runs, so look at the trend.

## 10. Deploying

The site is set up for Vercel.

1. Import the GitHub repository in Vercel.
2. Set the **Root Directory** to `bso-client`.
3. Add the environment variables from section 4 under Settings, then Environment Variables. Mark `SMTP_PASS` as **Sensitive**.
4. Deploy. Redeploy after you change any variable.

The site is hidden from search engines on purpose while it is a demo. Nothing in the code needs removing at launch: set `ALLOW_INDEXING=true` in the Vercel **Production** environment and redeploy (pages are static, so a redeploy is required). Also set `NEXT_PUBLIC_SITE_URL` to the real domain. Preview and demo deployments stay hidden. See the launch checklist in [`docs/SEO_STRATEGY.md`](docs/SEO_STRATEGY.md).

## 11. Troubleshooting

- **Port 3000 is already in use.** Stop the other process, or run `npm run dev -- -p 3001`.
- **Forms return "Email is not configured".** Fill in all of `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` and `FREE_CONSULTATION_TO` in `.env`, then restart `npm run dev`.
- **Changes to `.env` do not show.** Restart the dev server. Environment variables are read at startup. Variables starting with `NEXT_PUBLIC_` are baked in at build time, so rebuild after changing them.
- **Commit is rejected with `body's lines must not be longer than 100 characters`.** Split the commit body into several shorter lines or several `-m` options.
- **Commit is rejected with a type error.** Start the message with a valid type, for example `fix:` or `feat:`.
- **Hooks do not run after cloning.** Run `npm install` again inside `bso-client`. It sets the hooks up.
- **`format:check` fails in CI.** Run `npm run format`, then commit the changes.
- **Strange errors after switching branches.** Delete the `.next` folder and the `node_modules` folder, then run `npm install` again.

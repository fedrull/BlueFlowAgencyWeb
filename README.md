# BlueFlow Agency

Marketing site for BlueFlow Agency — a lead-generation agency for local
service businesses (Google Ads, Meta Ads, landing pages, tracking).

Built with Next.js (App Router), TypeScript, Tailwind CSS v4, and
[lucide-react](https://lucide.dev) icons. Available in English (`/`) and
Swedish (`/sv`).

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in the values, see below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The site runs and
looks correct without any environment variables set — the contact form
will show a clear error if you try to submit it before Resend is
configured, and "Book a Free Strategy Call" buttons fall back to the
contact page until a booking URL is set.

## Scripts

- `npm run dev` — start the dev server (Turbopack)
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint

## Environment variables

Copy `.env.example` to `.env.local` for local development. In production,
set the same variables in your hosting provider's dashboard (see
[Deploying](#deploying) below). Never commit real secrets — `.env.local`
is gitignored; only `.env.example` (with empty values) is tracked in git.

| Variable | Required | Description |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes, for the contact form to send email | API key from [resend.com](https://resend.com) |
| `CONTACT_FROM_EMAIL` | Yes, for the contact form | The "from" address, on a domain verified in Resend |
| `CONTACT_TO_EMAIL` | Yes, for the contact form | Inbox that receives new lead notifications |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Production URL, no trailing slash — used for canonical links, hreflang, sitemap, robots.txt and OG tags |
| `NEXT_PUBLIC_BOOKING_URL` | Optional | External scheduling link (Calendly, Cal.com, etc.) — see [Booking link](#booking-link) |

### Configuring Resend

1. Create a free account at [resend.com](https://resend.com).
2. Add and verify the domain you want to send from (Resend walks you
   through adding a few DNS records). Until a domain is verified, Resend
   only allows sending to your own account email — fine for testing, not
   for production.
3. Create an API key in the Resend dashboard and set it as
   `RESEND_API_KEY`.
4. Set `CONTACT_FROM_EMAIL` to an address on that verified domain, e.g.
   `leads@blueflowagency.com`.
5. Set `CONTACT_TO_EMAIL` to wherever leads should land — this can be any
   inbox, it doesn't need to be on the verified sending domain.

### Changing the receiving email

Update `CONTACT_TO_EMAIL` and redeploy (or restart the dev server
locally). No code changes needed.

### Setting the production domain

Set `NEXT_PUBLIC_SITE_URL` to your real domain, e.g.
`https://blueflowagency.com`. This feeds every canonical URL, the
hreflang alternates between the English and Swedish pages, the sitemap,
robots.txt and OpenGraph/Twitter metadata. If it's left unset, it
defaults to `http://localhost:3000`, which is fine for local development
but must be set correctly before launch.

### Booking link

Every "Book a Free Strategy Call" button on the site (navbar, hero,
footer, and the closing section of every page) resolves its link through
one function: `getStrategyCallHref()` in `lib/booking.ts`.

- If `NEXT_PUBLIC_BOOKING_URL` is **not** set, those buttons link to the
  contact page (`/kontakt` or `/en/contact`).
- If it **is** set (e.g. a Calendly link), every one of those buttons
  links straight there instead, and opens in a new tab.

There's no code to change either way — just set or unset the environment
variable and redeploy.

## Contact form and spam protection

- `app/api/contact/route.ts` validates the submission server-side
  (required fields, email format, length limits), checks a honeypot
  field, applies a best-effort in-memory rate limit per IP
  (`lib/rate-limit.ts`), then sends the notification email via
  `lib/email.ts`.
- The rate limiter lives in server memory. On a single long-running
  server this is a real limit; on serverless platforms with multiple
  concurrent instances it's best-effort rather than a hard global cap —
  intentionally simple, with no database required.
- No database is used anywhere — submissions are emailed, not stored.
- The API route never returns stack traces, provider error details or
  configuration info to the client, even when something fails.

## Internationalization

- Swedish is the **default locale** and lives at the root: `/`, `/tjanster`,
  `/om`, `/kontakt`, `/integritet`, `/cookies`. English lives under `/en`:
  `/en`, `/en/services`, `/en/about`, `/en/contact`, `/en/privacy`,
  `/en/cookies`. The Swedish URLs use natural Swedish slugs, not
  transliterations of the English ones.
- `proxy.ts` (Next's replacement for `middleware.ts`) stamps the resolved
  locale onto a request header so the root layout can set `<html lang>`
  correctly and pass translated copy down to shared components — no
  dynamic `[locale]` route segment is used, since the two locales don't
  share URL slugs.
- All copy lives in `lib/dictionaries/en.ts` and `lib/dictionaries/sv.ts`,
  typed against `lib/dictionaries/types.ts` so a string missing from
  either locale is a type error, not a silent gap.
- `lib/i18n/routes.ts` is the single source of truth mapping each page to
  its English and Swedish path — used by the language switcher, hreflang
  tags, and the sitemap.
- Adding a new page means adding a route to `routes.ts`, copy to both
  dictionaries, and two `page.tsx` files (one per locale).

## Legal pages

`/integritet` and `/cookies` (and their English equivalents,
`/en/privacy` and `/en/cookies`) are launch-ready drafts, not
legal advice. They're structured so company-specific details (legal
entity name, registration number, registered address) can be dropped in
once the business is formally incorporated — see the "Who we are"
section of `lib/dictionaries/en.ts` / `sv.ts` under `legal.privacy`.

The cookie policy accurately reflects the current state of the site: no
analytics, advertising or tracking cookies are in use. If you add Google
Analytics, Meta Pixel, or similar tools later, update that page and add a
consent banner before those tools load — the copy already says this is
what will happen.

## Deploying (Vercel)

1. Push this repository to GitHub/GitLab/Bitbucket and import it in
   [Vercel](https://vercel.com/new).
2. Add the environment variables from the table above in the Vercel
   project's Settings → Environment Variables.
3. Deploy. `npm run build` is what Vercel runs — no local-only paths or
   assumptions exist in the codebase, and all production URLs are built
   from `NEXT_PUBLIC_SITE_URL` rather than hardcoded.
4. Point your domain at the Vercel project, then update
   `NEXT_PUBLIC_SITE_URL` to match and redeploy.

## Project structure

```
app/
  page.tsx, tjanster/, om/, kontakt/        Swedish pages (default locale, at root)
  integritet/, cookies/                     Swedish legal pages
  en/                                        English pages (page.tsx, services/, about/,
                                              contact/, privacy/, cookies/)
  api/contact/route.ts                       Contact form endpoint
  opengraph-image.tsx, icon.tsx, apple-icon.tsx   Generated brand assets
  sitemap.ts, robots.ts
components/
  layout/     Navbar, Footer, Logo, LanguageSwitcher
  ui/         Button, Container, SectionHeading (shared primitives)
  home/       Home page sections
  services/   Services page detail sections + illustrative visuals
  about/      About page sections
  contact/    Contact form + info panel
  shared/     CTASection, PageHeader (reused across pages)
  legal/      LegalPage template (privacy + cookies)
lib/
  dictionaries/   en.ts, sv.ts, types.ts — all site copy, typed
  i18n/           locales.ts, routes.ts — locale + path mapping
  booking.ts      Strategy-call CTA href logic
  email.ts        Resend integration
  rate-limit.ts   In-memory rate limiter
  seo.ts          Per-page metadata builder (title, canonical, hreflang, OG)
  site-config.ts  Brand name, email, site URL
  utils.ts        `cn` class-merge helper
proxy.ts          Locale detection (Next's replacement for middleware.ts)
```

## Case studies (not yet live)

No case studies are rendered anywhere on the site — BlueFlow has no real
client results to show yet, and nothing fabricated (stats, logos, names)
should ever be added as a placeholder. When real case studies exist:

- Add a `caseStudies` entry to `lib/i18n/routes.ts` (e.g. `/kundcase` for
  Swedish, `/en/case-studies` for English) so it's picked up by the
  sitemap, canonicals and hreflang automatically.
- Add a typed `caseStudies` section to `lib/dictionaries/types.ts` and
  both dictionaries, following the existing `services`/`about` shape.
- Add the page under `app/kundcase/` and `app/en/case-studies/`, and link
  it from the navbar/footer once there's real content to show.

## Notes

- No fabricated stats, testimonials, client names, ROAS figures or
  "Google Partner" claims are used anywhere on the site — BlueFlow is a
  new agency, so credibility comes from design, process clarity and
  transparency instead.
- The homepage dashboard/metrics visual is explicitly labelled as
  illustrative, not real client data.

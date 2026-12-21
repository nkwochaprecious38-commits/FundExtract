# FundExtract

AI document extraction for alternative investments. Next.js 15 (App Router) · React · TypeScript · Tailwind · Supabase · Gemini · Stripe Payment Links.

## Features
- Public site: home, solutions (4), who-we-serve (5), why-FundExtract (AI approach, security, team), pricing, resources (6 articles + search), contact, privacy, terms.
- Auth: sign up, sign in, sign out, password reset, protected `/app/*` routes (middleware).
- App: dashboard, document upload (private Supabase Storage), Gemini extraction with schema validation and deterministic roll-forward checks, review/edit, CSV/JSON export, portfolio roll-up, settings, billing, notifications, usage limits.
- Payments: Stripe Payment Links; a plan is activated **only** by the signature-verified webhook `/api/stripe/webhook`.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in values (never commit secrets).
3. Supabase → SQL Editor → run `supabase/schema.sql`. All objects are `fx_`-prefixed, so it is safe in a shared project.
4. In Supabase Auth settings set the Site URL to your domain and add `https://YOUR-DOMAIN/auth/callback` to Redirect URLs.
5. `npm run dev`

## Environment variables
| Name | Required | Notes |
|---|---|---|
| NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY | yes | Supabase API settings |
| SUPABASE_SERVICE_ROLE_KEY | for billing | server only; the webhook uses it |
| NEXT_PUBLIC_SITE_URL | yes | public URL |
| GEMINI_API_KEY, GEMINI_MODEL | for extraction | without a key the API returns a clear 503 |
| NEXT_PUBLIC_STRIPE_LINK_STARTER / _PROFESSIONAL / _SCALE | yes | $47 / $57 / $97 |
| STRIPE_WEBHOOK_SECRET | for billing | endpoint `https://YOUR-DOMAIN/api/stripe/webhook`, event `checkout.session.completed` |

Upgrade buttons append `client_reference_id=<user id>` to each Payment Link. The webhook maps the paid amount (4700/5700/9700 cents) to a plan.

## Hostinger deployment (Node.js Web Apps)
This app needs a Node server (auth, API routes, middleware); static export will not work.
1. hPanel → Websites → Add Website → Node.js Apps → import the GitHub repo.
2. Framework Next.js, Node 20+. Build `npm run build`, start `npm start`.
3. Add every environment variable above, then deploy.
4. Point the domain, enable SSL, update Supabase Site URL and Redirect URLs.
5. Create the Stripe webhook and set `STRIPE_WEBHOOK_SECRET`.

## Known limitations
- No automated GP-portal collection, no look-through holdings, no public API, no team seats.
- Billing is monthly Payment Links; cancellation is handled through Stripe.
- Privacy and Terms are draft templates for counsel to review.

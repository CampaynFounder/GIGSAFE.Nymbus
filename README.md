# GIGSAFE — Powered by Nymbus

A multi-tenant escrow platform prototype for credit unions to offer solo gig
workers a way to collect deposits from their customers, with the funds held
in escrow until the work is confirmed complete.

**Live demo:** https://gigsafe-nymbus.pages.dev (custom domain `nymbus.pharren.work` pending DNS propagation)

## What this is

GIGSAFE lets a gig worker (HVAC tech, freelance designer, lawn care
operator) create an escrow request for a job, share a payment link with
their customer, and get paid once the customer confirms the work is done.
The credit union underwrites and hosts the experience; Nymbus provides the
platform and design system.

This prototype demonstrates three connected tiers:

1. **Nymbus Platform** — the operator view. See all financial institutions
   on the platform, their volume, and their health.
2. **Financial Institution Admin** — a credit union's view into their own
   escrow program: members, volume, dispute rate.
3. **Gig Worker / Customer** — the actual escrow flow. A worker creates an
   escrow and shares a link; the customer opens that link (no account
   needed), funds the escrow, and later confirms the work or raises an
   issue.

## Why this scope

The take-home brief was intentionally open in the personal finance/fintech
space. Based on the strategic research in `gigsafeidea.md` — gig workers'
documented cash-flow pain, and credit unions' 2026 push toward embedded,
API-first products — the most differentiated angle wasn't another
budgeting app. It was demonstrating that a CU-embedded escrow product for
solo gig vendors is *technically tractable*: multi-tenant from day one, with
a real onboarding-to-transaction lifecycle, not just a UI mockup.

That's why this build includes a full JWT auth system, FI self-onboarding,
and a no-login customer payment flow, rather than stopping at a styled
dashboard with mock data. The prototype's job is to make a financial
institution's decision-maker confident the integration is real, not just to
look nice.

## Tech stack

- **Frontend:** React + Vite + TypeScript, MUI Joy UI (the library behind
  the Nymbus Design System), React Router, TanStack Query, Zustand
- **Backend:** Cloudflare Pages Functions (edge functions, same deploy as
  the frontend)
- **Database:** Neon Postgres (serverless, multi-tenant schema)
- **Auth:** Custom JWT implementation using the Web Crypto API (no Node
  crypto dependency — required for edge runtime compatibility)
- **Deploy:** Cloudflare Pages, GitHub Actions CI/CD on push to `main`

## Design system

Built against the actual Nymbus Design System
(https://nymbus-joy.nymbus.com/design-system), which is a themed instance
of MUI Joy UI. Because the site is JS-rendered, the design tokens (colors,
fonts, shadows, radii) were extracted directly from the site's shipped CSS
and mapped into a custom Joy UI theme (`src/theme/index.ts`) rather than
guessed. Dark mode (charcoal `#1B2028`) is the default, matching the design
system's default appearance. See `docs/design-system-research.md` for the
extraction notes.

## Architecture

```
Cloudflare Pages (nymbus.pharren.work)
├── React SPA (frontend)
│   ├── Public routes: /login, /register, /pay/:token
│   ├── Tier 1: / (Nymbus platform)
│   └── Tier 2/3: /:clientId/admin, /:clientId/dashboard, ...
├── Cloudflare Functions (API, same deploy)
│   ├── /api/auth/* — login, register
│   ├── /api/platform/* — tenant list, FI application review
│   ├── /api/tenants/:clientId/* — escrows, members, metrics
│   └── /api/pay/:token — customer payment page (no auth)
└── Neon Postgres
    ├── tenants, users, escrows, escrow_events
    ├── fi_applications (KYB/CIP onboarding — status only, not real verification)
    └── escrow_tokens (signed customer payment links)
```

Full technical design, data model, and routing structure:
`.kiro/specs/escrow-dashboard/design.md`

## Multi-tenancy model

Every financial institution is a `tenant` row with a unique `client_id`
(used in the URL, e.g. `/summit-cu/dashboard`). All escrows, members, and
metrics are scoped by `tenant_id` at the query level. New FIs self-register
through `/register`, land in a `pending` status, and a Nymbus platform
admin approves or rejects them before their workers can transact.

## Auth model

JWTs are signed and verified using the Web Crypto API directly (no
`jsonwebtoken` or `bcrypt` — those rely on Node's `crypto` module, which
isn't available in Cloudflare's edge runtime). Passwords use PBKDF2.
Customer payment links are a separate, shorter-lived signed token scoped to
a single escrow — no login required, so a gig worker's customer can pay
without creating an account.

Full auth architecture, including the FI onboarding → Nymbus approval →
worker signup → customer payment lifecycle, is documented in the
conversation history and `.kiro/specs/escrow-dashboard/design.md`.

## Running locally

```bash
cd app
npm install
npm run dev          # frontend only, mock data
npm run build        # production build
wrangler pages dev ./dist  # full stack with Functions + Neon (requires .dev.vars)
```

For the full stack locally, create `app/.dev.vars`:
```
DATABASE_URL=<your neon connection string>
JWT_SECRET=<any string>
```

## Demo accounts

All seeded accounts use the password `password123`.

| Email | Role | Institution |
|---|---|---|
| admin@gigsafe.io | Platform Admin | — |
| sarah@summitcu.org | FI Admin | Summit Credit Union |
| mike@hvacpro.com | Worker | Summit Credit Union |
| lisa@designstudio.co | Worker | Summit Credit Union |
| james@harborfcu.org | FI Admin | Harbor Federal Credit Union |
| carlos@lawncare.net | Worker | Harbor Federal Credit Union |

## Try the end-to-end flow

1. Log in as `mike@hvacpro.com`
2. Create a new escrow — get a shareable payment link
3. Open that link in a private/incognito window (simulates the customer,
   no login)
4. Fund the escrow, then confirm work complete (or raise an issue)
5. Log back in as the worker and see the status change reflected

## Known limitations / what's mocked

- **KYC/KYB/CIP verification** is not real — an FI's onboarding status is a
  manual approve/reject by a platform admin, not an actual identity/business
  verification integration. Documented as a v2 requirement.
- **No real payment rail** — funding/releasing an escrow is a database
  status change, not an actual ACH or card transaction. The `gigsafeidea.md`
  research flags the real BaaS/sponsor-bank integration as its own project.
- **JWTs are long-lived (24h)** with no refresh token rotation implemented,
  for demo simplicity.
- **Custom domain** (`nymbus.pharren.work`) requires a manual CNAME record
  in Cloudflare DNS that wasn't completed during this session — the app is
  fully live at the `.pages.dev` URL in the meantime.

## Next steps

- Real KYB/CIP verification integration (Persona, Middesk, or similar)
- Real payment rail via a BaaS provider (Unit, Synctera — see
  `gigsafeidea.md` for the competitive landscape on this)
- Refresh token rotation and shorter-lived access tokens
- Email notifications to customers when a payment link is created
- Admin-side dispute resolution workflow (currently disputes just flag
  status; no resolution UI)

## Documentation map

- `.kiro/specs/escrow-dashboard/` — requirements.md, design.md, tasks.md
- `docs/design-system-research.md` — Nymbus Design System token extraction
- `gigsafeidea.md` — strategic/market research behind the scope decision
- `AI_USAGE.md` — how AI was used to build this
- `docs/ai-cost-analysis.md` — cost/value justification by phase
- `.kiro/session-log/` — running log of prompts and agent actions

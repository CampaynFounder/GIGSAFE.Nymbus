# Fast Follower Backlog

Items intentionally deferred from the v1 prototype to stay within the exercise's
time budget. Each is scoped to what a real v2 effort would need to consider.
This list should be read alongside `.kiro/specs/escrow-dashboard/design.md`
(architecture) and `gigsafeidea.md` (strategic framing).

## Security & Auth Hardening

- **Refresh token rotation** — v1 issues a long-lived JWT (24h) with no refresh
  flow. Production needs short-lived access tokens (~15 min) + rotating refresh
  tokens stored server-side (the `refresh_tokens` table exists in the schema
  but is unused).
- **Password hashing algorithm** — v1 uses PBKDF2 via Web Crypto (edge-compatible).
  Evaluate Argon2id via a WASM binding for stronger resistance to offline attack,
  if Cloudflare Workers CPU budget allows.
- **Rate limiting** — no rate limiting on `/api/auth/login`, `/api/auth/register`,
  or the customer `/api/pay/:token` endpoints. Needed before public exposure
  (Cloudflare's built-in rate limiting rules would be the fastest path).
- **Escrow share token replay** — tokens are single-use conceptually (`used_at`
  is stamped) but the API doesn't yet enforce it — a customer could re-fund/
  re-confirm after the fact. Add an explicit `used_at IS NULL` guard.
- **CORS / CSRF** — API currently trusts same-origin only implicitly via
  Cloudflare Pages Functions. No explicit CSRF protection on state-changing
  requests. Fine for same-origin SPA; would need attention if a separate
  frontend origin is introduced.
- **Audit logging** — `escrow_events` captures escrow-level history, but there's
  no audit trail for admin actions (approvals, member changes) or auth events
  (login attempts, failed logins).

## KYC / KYB / CIP — Currently Mocked

- **Real KYB verification** — v1's FI onboarding form captures institution name
  only; the `fi_applications` table has fields for EIN, charter number, contact
  info, and documents, but the registration flow doesn't collect or verify them.
- **Document upload & storage** — no file upload for charter documents, EIN
  verification, etc. Would need Cloudflare R2 (or similar) + a review UI for
  Nymbus admins to inspect uploaded docs.
- **CIP for gig workers** — worker signup has no identity verification at all
  (name + email only). A production flow would need SSN/TIN capture and a
  KYC vendor integration (Persona, Alloy, Socure, etc.) before a worker can
  create their first escrow.
- **Automated KYB checks** — v1's approval flow is 100% manual (a platform
  admin clicks Approve/Reject). Production should pre-screen applications
  against a business verification API before they hit a human reviewer.

## Payments & Rails

- **Real payment processing** — the "Fund Escrow" and "Release Funds" actions
  update a status field only; no money moves. Per `gigsafeidea.md`'s flagged
  rail decision, this needs a BaaS/sponsor-bank integration (Unit, Synctera,
  Treasury Prime) or ACH processor before any real dollar amount can be
  collected or disbursed.
- **Escrow fee handling** — no fee model implemented (per-transaction fee vs.
  platform licensing fee, per the business model options in `gigsafeidea.md`).
- **Partial releases / installment escrow** — v1 supports only full fund →
  full release. Real gig work often needs milestone-based partial releases.
- **Refunds** — no refund path if a dispute resolves in the customer's favor
  after funds are already funded (currently just a status flag, no reversal
  logic since there's no real money movement yet).

## Notifications

- **Email notifications** — no emails are sent at any step (escrow created,
  funded, disputed, released, FI approved/rejected). Every state change is
  currently silent — the user has to notice on next login. Needs a transactional
  email provider (Postmark, Resend, SES) wired into the escrow event pipeline.
- **SMS for customer links** — the payment link is copy/paste only in v1.
  Real usage would want to text/email the link directly to the customer at
  escrow creation time.
- **Webhook support** — no way for a credit union's own systems to subscribe
  to escrow lifecycle events (funded, released, disputed) for their own
  downstream reconciliation.

## Multi-Tenancy & Enterprise Readiness

- **True row-level security (RLS)** — the schema description in design.md
  calls for Postgres RLS policies; v1 enforces tenant isolation only at the
  application/query layer (every query filters by `tenant_id` explicitly).
  Defense-in-depth would add RLS policies directly on the Neon tables.
- **Tenant branding** — the `tenants.branding` JSONB column exists but is
  unused. Real white-labeling (FI logo, custom colors within the Nymbus
  system) is a v2 feature hinted at in the design but not built.
- **Custom domains per FI** — all tenants currently share the same
  `nymbus.pharren.work` domain with a `/clientId/` path prefix. Enterprise
  FIs may expect their own subdomain or fully custom domain.
- **SSO / SAML for FI admins** — credit unions with existing identity
  providers will want SAML or OIDC federation rather than email/password
  signup, especially for `fi_admin` accounts.
- **Role granularity** — only three roles exist (`platform_admin`, `fi_admin`,
  `worker`). Real FI orgs likely need multiple admin seats with different
  permission levels (e.g. read-only compliance reviewer vs. full admin).

## Product Features Not Built

- **Search / advanced filtering** — escrow lists support a single status
  filter; no date-range, amount-range, or text search across descriptions/
  customer names.
- **Reporting & export** — no CSV/PDF export of escrow activity for FI
  compliance teams (mentioned as a "v2 reports" placeholder in design.md).
- **Dispute resolution workflow** — v1 lets an admin manually override an
  escrow's status (including out of `disputed`), but there's no structured
  dispute case (evidence upload, back-and-forth messaging, resolution notes
  beyond a single free-text field).
- **Bulk actions** — no way for an admin to act on multiple escrows at once
  (e.g., bulk-remind pending customers).
- **Worker-side analytics** — the worker dashboard shows current totals but
  no historical trend (e.g., month-over-month volume chart).
- **Mobile app** — v1 is a responsive web app only, per the original scope
  decision. A native app is out of scope but was noted as a possible v2
  direction for the gig-worker-first experience.

## Testing & Operational Maturity

- **Automated tests** — no unit/integration/e2e test suite exists yet. All
  verification in this exercise was manual (curl smoke tests + browser
  checks). A real v2 effort should add test coverage before further feature
  work, particularly around the JWT auth and tenant-isolation logic.
- **Error monitoring** — no Sentry/error-tracking integration; failures in
  Cloudflare Functions are only visible via `wrangler` logs.
- **Staging environment** — v1 deploys straight to the production Cloudflare
  Pages project on every push. A staging branch/preview deploy step would
  reduce risk once real users are involved.
- **Database migrations tooling** — schema changes were applied via direct
  SQL through the Neon MCP; no versioned migration files exist. Worth adopting
  a migration tool (e.g. `node-pg-migrate`, Drizzle migrations) before the
  schema evolves further.

## Prioritization Note

If continuing this into a real pilot, the recommended order is:
1. Real KYB/CIP (blocks any real money movement)
2. BaaS/payment rail integration (the core value prop can't ship without it)
3. Notifications (email at minimum — silent state changes are a real UX gap)
4. Refresh token rotation + rate limiting (baseline security before wider access)
5. Everything else, driven by actual FI pilot feedback

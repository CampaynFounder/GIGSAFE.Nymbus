# Tasks: GIGSAFE Multi-Tenant Escrow Dashboard

## Wave 0 — CI/CD & Skeleton Deploy
- [x] Scaffold React + Vite + TypeScript project
- [x] Install dependencies (@mui/joy, @emotion/react, @emotion/styled, react-router-dom, @tanstack/react-query, zustand)
- [x] Configure Joy UI theme with CssVarsProvider (Nymbus-aligned tokens, extracted from live design system CSS)
- [x] Create basic route structure (all three tiers stubbed)
- [x] Set up Cloudflare Pages deploy config
- [x] Create GitHub Actions workflow (push main → build → deploy)
- [x] Deploy v1 skeleton to Cloudflare Pages (nymbus.pharren.work pending DNS)
- [x] Set up Neon MCP config (.kiro/settings/mcp.json)

## Wave 1 — Data Model, Auth & API
- [x] Create Neon DB schema (tenants, users, escrows, escrow_events, fi_applications, escrow_tokens, refresh_tokens)
- [x] Seed mock data (2 FI tenants, 6 users across roles, 8 escrows across statuses, event history)
- [x] JWT auth implementation (Web Crypto API, edge-compatible — no Node crypto deps)
- [x] Password hashing (PBKDF2, edge-compatible)
- [x] POST /api/auth/login, POST /api/auth/register
- [x] GET /api/platform/tenants, GET/PATCH /api/platform/applications
- [x] GET/POST /api/tenants/:clientId/escrows
- [x] GET/PATCH /api/tenants/:clientId/escrows/:escrowId
- [x] GET /api/tenants/:clientId/metrics
- [x] GET /api/tenants/:clientId/members
- [x] GET/POST /api/pay/:token (customer-facing, no auth, signed escrow token)
- [x] Build PlatformLayout shell (Nymbus-branded)
- [x] Build TenantLayout shell (co-branded sidebar, responsive with mobile nav)
- [x] Build DemoToolbar (tier/role switcher for reviewer walkthrough)
- [x] Set up Zustand stores (appStore for demo nav, authStore for real auth)

## Wave 2 — Screens & End-to-End Flows
- [x] LoginPage, RegisterPage (FI onboarding + worker signup)
- [x] PlatformDashboard (tenant table, aggregate metrics)
- [x] AdminDashboard (tenant-scoped metrics)
- [x] WorkerDashboard (personal metrics + recent escrows)
- [x] CreateEscrow form → generates shareable customer payment link
- [x] CustomerPayment page (/pay/:token) — fund, confirm complete, or dispute
- [x] API client (src/lib/api.ts) wired to all backend endpoints
- [ ] EscrowList (live data) — worker's full escrow list with filters
- [ ] EscrowDetail (live data) — full info + event timeline + share link
- [ ] MemberList (admin) — table of workers with usage stats
- [ ] AdminEscrowList — all escrows in tenant, filterable
- [ ] FI Applications review screen (Nymbus platform admin approve/reject)

## Wave 3 — Polish
- [x] Dark mode as default (matches Nymbus design system)
- [x] Mobile responsive layouts (sidebar → hamburger nav, stacking grids)
- [x] Contrast fixes (cards, dropdowns, demo toolbar)
- [x] Safari compatibility (build target, removed inline keyframes)
- [ ] Loading/error/empty states audit across all screens

## Wave 4 — Ship
- [ ] Write README.md
- [ ] Write AI_USAGE.md
- [ ] Write docs/ai-cost-analysis.md
- [ ] Final commit + push to public GitHub
- [ ] Verify live deployment

## Known Gaps (documented, not blocking)
- Real KYC/KYB/CIP verification — mocked as manual approve/reject by platform admin
- Real payment rails — escrow fund/release is a status change, no actual money movement
- Refresh token rotation — using long-lived JWT (24h) for demo simplicity
- Custom domain (nymbus.pharren.work) — CNAME record requires manual DNS step (documented for user)

# Technical Design: GIGSAFE Multi-Tenant Escrow Dashboard

## Introduction

GIGSAFE demonstrates a credit-union-embedded escrow service for solo gig vendors. The prototype targets FI decision-makers as the primary audience — proving that the integration is tractable and the multi-tenant architecture is sound.

**Differentiation angle** (from market research): No existing product combines escrow UX with FI-grade multi-tenancy for solo gig vendors. Gig fintechs focus on instant payout; BaaS providers are plumbing. GIGSAFE fills the gap.

**Design system:** MUI Joy UI (`@mui/joy`) — the Nymbus Design System is built on Joy UI. See `docs/design-system-research.md` for details.

## Architecture

```
┌─────────────────────────────────────────────────────┐
│                  Cloudflare Pages                     │
│              nymbus.pharren.work                      │
├─────────────────────────────────────────────────────┤
│  React + Vite + TypeScript                           │
│  ├── MUI Joy UI (Nymbus theme)                       │
│  ├── React Router (tenant-aware routing)             │
│  ├── TanStack Query (data fetching / caching)        │
│  └── Zustand (lightweight state)                     │
├─────────────────────────────────────────────────────┤
│  Cloudflare Functions (API layer)                    │
│  ├── /api/tenants/:clientId/escrows                  │
│  ├── /api/tenants/:clientId/escrows/:id              │
│  ├── /api/tenants/:clientId/members                  │
│  └── /api/tenants/:clientId/metrics                  │
├─────────────────────────────────────────────────────┤
│  Neon PostgreSQL (multi-tenant, RLS)                 │
│  ├── tenants                                         │
│  ├── members                                         │
│  ├── escrows                                         │
│  └── escrow_events                                   │
└─────────────────────────────────────────────────────┘
```

## Data Model

### tenants
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| client_id | varchar(50) | Unique, URL-safe slug |
| name | varchar(255) | FI display name |
| branding | jsonb | Optional theme overrides |
| created_at | timestamptz | |

### members
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| tenant_id | uuid | FK → tenants.id |
| email | varchar(255) | |
| name | varchar(255) | |
| role | enum | 'worker' or 'admin' |
| created_at | timestamptz | |

### escrows
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| tenant_id | uuid | FK → tenants.id |
| member_id | uuid | FK → members.id (creator) |
| amount | numeric(12,2) | |
| description | text | |
| payer_email | varchar(255) | |
| status | enum | pending/funded/released/disputed/expired |
| due_date | date | |
| created_at | timestamptz | |
| updated_at | timestamptz | |

### escrow_events
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| escrow_id | uuid | FK → escrows.id |
| event_type | varchar(50) | status_change, note, etc. |
| old_status | varchar(20) | nullable |
| new_status | varchar(20) | nullable |
| metadata | jsonb | |
| created_at | timestamptz | |

## Three-Tier User Model

```
┌────────────────────────────────────────────────────────────────┐
│  NYMBUS (Platform Operator)                                     │
│  "How are my FI clients performing on this product?"            │
├────────────────────────────────────────────────────────────────┤
│  FINANCIAL INSTITUTION (Credit Union Admin)                      │
│  "How is this escrow product serving my members?"               │
├────────────────────────────────────────────────────────────────┤
│  GIG WORKER (End Customer / Member)                             │
│  "Where's my money? Can I get paid?"                            │
└────────────────────────────────────────────────────────────────┘
```

### Tier 1: Nymbus Platform Operator
- Platform-wide metrics (total FIs, total volume, growth)
- Tenant health table (all FIs with status indicators)
- Nymbus-branded (own logo/colors)

### Tier 2: Financial Institution Admin
- Tenant-scoped metrics (volume, members, dispute rate)
- Member list, escrow oversight
- Co-branded (Nymbus base + FI logo/name)

### Tier 3: Gig Worker (End Customer)
- Personal escrow dashboard
- Create/view/track escrows
- Action-oriented language ("Get Paid" not "Release Escrow")
- Same co-branded shell, simplified nav

## Routing Structure

```
/                              → Nymbus Platform (tenant overview)
/platform/tenants              → All FI tenants table
/platform/tenants/:clientId    → Tenant health detail
/:clientId/admin               → FI Admin dashboard
/:clientId/admin/members       → Member list
/:clientId/admin/escrows       → All escrows (admin oversight)
/:clientId/dashboard           → Gig Worker home
/:clientId/escrows             → Worker's escrow list
/:clientId/escrows/new         → Create escrow
/:clientId/escrows/:id         → Escrow detail
```

## Key Technical Decisions

1. **Cloudflare Functions for API** — keeps everything in one deploy target, no separate backend service needed for prototype
2. **Neon + RLS** — row-level security policies enforce tenant isolation at the DB level, not just app level
3. **Mock auth** — role/tenant switcher in the UI for demo purposes; no real OAuth flow in v1
4. **TanStack Query** — handles caching, loading/error states, and refetching without boilerplate
5. **Zustand over Redux** — minimal state needs (current tenant, current user role); Zustand is lighter

## Component Hierarchy

```
App
├── ThemeProvider (Joy UI CssVarsProvider + Nymbus theme)
├── Router
│   ├── PlatformLayout (Tier 1: Nymbus-branded shell)
│   │   ├── PlatformDashboard (metrics + tenant table)
│   │   └── TenantHealthDetail
│   ├── TenantLayout (Tier 2 & 3: co-branded sidebar + header)
│   │   ├── AdminDashboard (Tier 2: aggregate metrics)
│   │   ├── MemberList (Tier 2: member table)
│   │   ├── AdminEscrowList (Tier 2: oversight view)
│   │   ├── WorkerDashboard (Tier 3: personal metrics + activity)
│   │   ├── EscrowList (Tier 3: my escrows)
│   │   ├── EscrowDetail (Tier 3: detail + timeline)
│   │   └── CreateEscrow (Tier 3: form)
│   └── NotFound
└── DemoToolbar (tier/role switcher for prototype walkthrough)
```

## API Design

All endpoints scoped under `/api/tenants/:clientId/`:

| Method | Path | Description |
|--------|------|-------------|
| GET | /escrows | List escrows (filterable by status, member) |
| POST | /escrows | Create new escrow |
| GET | /escrows/:id | Get escrow detail with events |
| PATCH | /escrows/:id | Update status |
| GET | /members | List members in tenant |
| GET | /metrics | Aggregate metrics for tenant |

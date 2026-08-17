# Requirements: GIGSAFE Multi-Tenant Escrow Dashboard

## Context
GIGSAFE is a credit-union-embedded escrow platform for solo gig vendors. This prototype demonstrates the concept to FI decision-makers — proving the integration is tractable and the UX is viable.

Multi-tenant: each financial institution (credit union) gets an isolated tenant, identified by a unique `client_id`. The dashboard serves both the FI admin view and the gig worker member view.

## Functional Requirements

### FR-1: Multi-Tenant Authentication & Routing
- **When** a user navigates to the app, **the system shall** identify the tenant from the URL path or subdomain (e.g., `/tenant/{client_id}/...`)
- **When** no valid tenant is identified, **the system shall** display a tenant selection / onboarding screen
- **The system shall** isolate all data queries by `client_id` so tenants never see each other's data

### FR-2: Escrow Account Management
- **When** a gig worker creates an escrow request, **the system shall** store the request with: amount, description, payer info, due date, status, and associated `client_id`
- **The system shall** support escrow statuses: `pending`, `funded`, `released`, `disputed`, `expired`
- **When** an escrow reaches its due date unfunded, **the system shall** mark it as `expired`

### FR-3: Escrow Dashboard (Gig Worker View)
- **The system shall** display a list of all escrow accounts for the authenticated gig worker
- **The system shall** show summary metrics: total in escrow, pending, released this month
- **When** a gig worker selects an escrow, **the system shall** display full details and status history

### FR-4: FI Admin View
- **When** an FI admin logs in, **the system shall** display aggregate metrics across all gig workers in their tenant
- **The system shall** show: total escrow volume, active escrows, member count, transaction history
- **The system shall** allow admins to view individual member escrow activity (read-only)

### FR-5: Create Escrow Flow
- **The system shall** provide a form to create a new escrow with: amount, description, payer email, due date
- **When** submitted, **the system shall** generate a unique escrow ID and set status to `pending`
- **The system shall** validate required fields and amount > 0 before creation

### FR-6: Design System Compliance
- **The system shall** use MUI Joy UI components (`@mui/joy`) as the Nymbus Design System base
- **The system shall** apply consistent typography, color, and spacing tokens throughout
- **The system shall** support light/dark mode via Joy UI's `CssVarsProvider`

## Non-Functional Requirements

### NFR-1: Performance
- Dashboard initial load shall complete in < 2 seconds on broadband
- API responses shall return in < 500ms for standard queries

### NFR-2: Multi-Tenancy Isolation
- All database queries shall be scoped by `client_id`
- No cross-tenant data leakage at the query level (row-level security in Neon)

### NFR-3: Deployment
- Deployed to Cloudflare Pages at `nymbus.pharren.work`
- CI/CD via GitHub Actions on push to `main`

### NFR-4: Data
- Mock data for the prototype (no real bank APIs)
- Data stored in Neon PostgreSQL with multi-tenant schema

## Out of Scope (v1 prototype)
- Real payment rails / BaaS integration (flagged for v2)
- Email notifications to payers
- Mobile-native views (responsive web only)

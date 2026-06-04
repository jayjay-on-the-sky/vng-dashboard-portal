# VNG Dashboard Portal — Developer Setup

## Prerequisites
- Node.js 18+
- A free [Neon](https://neon.tech) PostgreSQL database

## Quick Start

```bash
# 1. Clone and install
git clone <repo-url>
cd vng-dashboard-portal
npm install

# 2. Set up environment variables
cp .env.example .env.local
# Edit .env.local — fill in NEON_DATABASE_URL and ADMIN_PASSWORD

# 3. Seed demo data
npm run seed
# Creates all tables and inserts demo data for May 2026.
# All seeded data is fictional — safe for development.

# 4. Run the dev server
npm run dev
# Open http://localhost:3000
```

## What you will see
All 8 team dashboards load with **demo data** — fictional numbers that match the
real schema shape. Your job (depending on which track you are assigned) is to
build the admin panel so real data can be entered without modifying code.

## Track assignments
| Track | Scope |
|-------|-------|
| A — Admin Foundation | Auth, month manager, shared form components |
| B — HR Team Forms    | C&B, HRBP/L&D, HRGS data entry forms |
| C — CBC Team Forms   | BIE, CC, EB, PR data entry forms |
| D — AI Agent         | Claude tool definitions, insight generator, chat panel |

Read your track brief (provided separately) before writing any code.

## Important rules
- Never modify files in `/app/bie`, `/app/ta`, `/app/cc`, `/app/eb`, `/app/pr`, `/app/cnb`, `/app/hrbp`, `/app/hrms` (dashboard pages — already done)
- All DB access via `import { sql } from "@/lib/db"` — never create your own neon client
- All admin routes must call `requireAdminSession()` at the top
- Run `npm run build` and `npm run lint` before submitting a PR

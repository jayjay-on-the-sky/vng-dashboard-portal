/* eslint-disable @typescript-eslint/no-explicit-any */
// lib/db.ts
// Real Neon PostgreSQL client.
// Set NEON_DATABASE_URL in .env.local before running.
// Run `npm run seed` to populate tables with demo data.
import { neon } from '@neondatabase/serverless'

if (!process.env.NEON_DATABASE_URL) {
  throw new Error(
    'NEON_DATABASE_URL is not set.\n' +
    'Copy .env.example to .env.local and fill in your Neon connection string.\n' +
    'Get a free database at https://neon.tech'
  )
}

export const sql = neon(process.env.NEON_DATABASE_URL) as any

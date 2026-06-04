// lib/pr/schema.ts
import { sql } from '../db'

export async function migratePr() {
  await sql`
    CREATE TABLE IF NOT EXISTS pr_dashboard_data (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      payload JSONB NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `
}

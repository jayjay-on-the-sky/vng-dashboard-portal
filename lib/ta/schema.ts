// lib/ta/schema.ts
import { sql } from '../db'

export async function migrateTa() {
  await sql`
    CREATE TABLE IF NOT EXISTS ta_funnel (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      stage TEXT NOT NULL CHECK (stage IN ('Applied', 'Screened', 'Interview', 'Offered', 'Hired')),
      candidate_count INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS ta_lead_times (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      stage TEXT NOT NULL,
      avg_days NUMERIC(4, 1) NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS ta_source_efficiency (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      source_name TEXT NOT NULL,
      candidates_hired INT NOT NULL DEFAULT 0,
      conversion_rate NUMERIC(5, 2) NOT NULL DEFAULT 0,
      cost_per_hire INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS ta_dashboard_data (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      payload JSONB NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `
  
  console.log('TA schema migration complete')
}

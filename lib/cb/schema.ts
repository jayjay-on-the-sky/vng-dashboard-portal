// lib/cb/schema.ts
import { sql } from '../db'

export async function migrateCb() {
  await sql`
    CREATE TABLE IF NOT EXISTS cb_budget_actual (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      expense_category TEXT NOT NULL,
      budget_amount INT NOT NULL DEFAULT 0,
      actual_amount INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS cb_salary_benchmarks (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      job_role TEXT NOT NULL,
      min_salary INT NOT NULL DEFAULT 0,
      median_salary INT NOT NULL DEFAULT 0,
      max_salary INT NOT NULL DEFAULT 0,
      market_p50 INT NOT NULL DEFAULT 0,
      market_p75 INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `
  console.log('C&B schema migration complete')
}

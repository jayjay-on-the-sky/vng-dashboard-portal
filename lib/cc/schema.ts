// lib/cc/schema.ts
import { sql } from '../db'

export async function migrateCc() {
  await sql`
    CREATE TABLE IF NOT EXISTS cc_operational_metrics (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      channel TEXT NOT NULL,
      metric_name TEXT NOT NULL,
      metric_value TEXT NOT NULL,
      vs_prior TEXT,
      details TEXT,
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `
  await sql`
    CREATE TABLE IF NOT EXISTS cc_projects (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      code TEXT NOT NULL,
      status TEXT NOT NULL CHECK (status IN ('Done', 'In Progress')),
      description TEXT NOT NULL,
      metrics JSONB NOT NULL,
      gains_losses JSONB NOT NULL,
      next_milestone TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `
  await sql`
    CREATE TABLE IF NOT EXISTS cc_budget (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      category TEXT NOT NULL,
      spent_amount NUMERIC(15, 2) NOT NULL DEFAULT 0,
      allocated_amount NUMERIC(15, 2) NOT NULL DEFAULT 0,
      details TEXT,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `
  await sql`
    CREATE TABLE IF NOT EXISTS cc_next_focus (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      category TEXT NOT NULL,
      task_name TEXT NOT NULL,
      details TEXT,
      due_date DATE,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `
  await sql`
    CREATE TABLE IF NOT EXISTS cc_innovations (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      type TEXT NOT NULL CHECK (type IN ('Process Change', 'AI in Practice')),
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      owner TEXT,
      outcome TEXT,
      learnings TEXT,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `
}

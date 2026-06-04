// lib/ld/schema.ts
import { sql } from '../db'

export async function migrateLd() {
  await sql`
    CREATE TABLE IF NOT EXISTS ld_snapshot (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      ai_adoption TEXT NOT NULL,
      ai_adoption_desc TEXT NOT NULL,
      hiring_status TEXT NOT NULL,
      hiring_status_desc TEXT NOT NULL,
      reporting_efficiency TEXT NOT NULL,
      reporting_efficiency_desc TEXT NOT NULL,
      self_learning TEXT NOT NULL,
      self_learning_desc TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS ld_aimpower (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      program_name TEXT NOT NULL,
      tagline TEXT NOT NULL,
      competencies JSONB NOT NULL,
      phases JSONB NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS ld_hrbp_updates (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      partnership_insight TEXT NOT NULL,
      operational_focus JSONB NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS ld_hiring (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      job_family TEXT NOT NULL,
      target INT NOT NULL,
      onboarded INT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS ld_next_focus (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `
}

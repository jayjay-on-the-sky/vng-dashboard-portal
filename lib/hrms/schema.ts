// lib/hrms/schema.ts
import { sql } from '../db'

export async function migrateHrms() {
  await sql`
    CREATE TABLE IF NOT EXISTS hrms_headcount (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      department TEXT NOT NULL,
      active_count INT NOT NULL DEFAULT 0,
      joiners INT NOT NULL DEFAULT 0,
      leavers INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS hrms_occupancy (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      office_location TEXT NOT NULL,
      total_desks INT NOT NULL DEFAULT 0,
      occupied_desks INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS hrms_assets (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      asset_type TEXT NOT NULL,
      total_inventory INT NOT NULL DEFAULT 0,
      assigned_count INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  // ==================== NEW TABLES FOR PHASE 7 ====================

  // 1. Workforce and Demographics Snapshot (one per month)
  await sql`
    CREATE TABLE IF NOT EXISTS hrms_workforce_snapshot (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE UNIQUE,
      net_headcount INT NOT NULL,
      net_forecast INT NOT NULL,
      gross_headcount INT NOT NULL,
      gross_annual_plan INT NOT NULL,
      vietnam_count INT NOT NULL,
      overseas_count INT NOT NULL,
      gender_split JSONB NOT NULL,
      age_split JSONB NOT NULL,
      level_split JSONB NOT NULL,
      seniority_split JSONB NOT NULL,
      exits_ytd INT NOT NULL,
      exits_voluntary INT NOT NULL,
      exits_involuntary INT NOT NULL,
      turnover_ytd_pct NUMERIC(5,2) NOT NULL,
      highest_bu_turnover TEXT NOT NULL,
      highest_bu_turnover_pct NUMERIC(5,2) NOT NULL,
      highest_jf_turnover TEXT NOT NULL,
      highest_jf_turnover_pct NUMERIC(5,2) NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  // 2. Business Unit Level Demographics, Plan, and Turnover
  await sql`
    CREATE TABLE IF NOT EXISTS hrms_bu_metrics (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      bu_name TEXT NOT NULL,
      net_hc INT NOT NULL,
      gross_hc INT NOT NULL,
      plan_hc INT NOT NULL,
      forecast_hc INT NOT NULL,
      plan_cost NUMERIC(10,2) NOT NULL, -- in billion VND
      forecast_cost NUMERIC(10,2) NOT NULL,
      voluntary_exits INT NOT NULL,
      involuntary_exits INT NOT NULL,
      turnover_pct NUMERIC(5,2) NOT NULL,
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      UNIQUE(month_id, bu_name)
    )
  `

  // 3. Job Family Details
  await sql`
    CREATE TABLE IF NOT EXISTS hrms_job_family_metrics (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      jf_name TEXT NOT NULL,
      gross_hc INT NOT NULL,
      voluntary_exits INT NOT NULL,
      involuntary_exits INT NOT NULL,
      turnover_pct NUMERIC(5,2) NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      UNIQUE(month_id, jf_name)
    )
  `

  // 4. ATS SteerCo Milestones Timeline
  await sql`
    CREATE TABLE IF NOT EXISTS hrms_ats_milestones (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      milestone_date TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      status TEXT NOT NULL, -- 'done', 'fail', 'upcoming'
      is_revised BOOLEAN NOT NULL DEFAULT FALSE,
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  // 5. ATS SteerCo Decisions History
  await sql`
    CREATE TABLE IF NOT EXISTS hrms_ats_decisions (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      decision_date TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      status_icon TEXT NOT NULL, -- 'success', 'failure', 'alert', 'info'
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  // 6. ATS SteerCo Action Plan Calendar
  await sql`
    CREATE TABLE IF NOT EXISTS hrms_ats_action_plan (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      plan_date TEXT NOT NULL,
      activity TEXT NOT NULL,
      responsibility TEXT NOT NULL,
      badge_text TEXT NOT NULL,
      badge_type TEXT NOT NULL, -- 'critical', 'important', 'review', 'validation', 'final', 'golive'
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  // 7. ATS SteerCo Global Recap & Metadata
  await sql`
    CREATE TABLE IF NOT EXISTS hrms_ats_recap (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE UNIQUE,
      pentest_status TEXT NOT NULL,
      biz_verify_status TEXT NOT NULL,
      rehearsal_r3_status TEXT NOT NULL,
      root_causes JSONB NOT NULL, -- array of { title, desc, icon }
      commitments JSONB NOT NULL, -- array of strings
      success_criteria JSONB NOT NULL, -- array of { title, desc, checked }
      escalation_protocol JSONB NOT NULL, -- array of { severity, title, desc }
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  console.log('HRMS schema migration complete')
}

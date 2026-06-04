// lib/eb/schema.ts
import { sql } from '../db'

export async function migrateEb() {
  await sql`
    CREATE TABLE IF NOT EXISTS eb_snapshot (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      new_followers TEXT NOT NULL,
      social_er TEXT NOT NULL,
      internal_reach TEXT NOT NULL,
      partners_engaged INT NOT NULL DEFAULT 0,
      multiple_projects INT NOT NULL DEFAULT 0,
      key_projects_transformation TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS eb_area_highlights (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      area TEXT NOT NULL,
      followers_growth INT NOT NULL DEFAULT 0,
      total_reach INT NOT NULL DEFAULT 0,
      engagement_rate TEXT NOT NULL,
      video_views TEXT NOT NULL,
      active_projects INT NOT NULL DEFAULT 0,
      open_rate TEXT,
      satisfaction TEXT,
      custom_json JSONB,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS eb_vnu (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      category TEXT NOT NULL,
      title TEXT NOT NULL,
      status TEXT NOT NULL,
      expected_count TEXT,
      details_json JSONB,
      timeline_json JSONB,
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS eb_channel_performance (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      category TEXT NOT NULL,
      metric_name TEXT NOT NULL,
      fb_corp TEXT,
      li_corp TEXT,
      fb_lav TEXT,
      tt_lav TEXT,
      ig_lav TEXT,
      yt_lav TEXT,
      ic_reach_views TEXT,
      custom_row_json JSONB,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS eb_projects (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      area TEXT NOT NULL,
      name TEXT NOT NULL,
      status TEXT NOT NULL CHECK (status IN ('Completed', 'Ongoing')),
      description TEXT NOT NULL,
      kpis_json JSONB NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS eb_upcoming (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      area TEXT NOT NULL,
      project_name TEXT NOT NULL,
      priority TEXT NOT NULL,
      timeline TEXT NOT NULL,
      next_steps TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `
}

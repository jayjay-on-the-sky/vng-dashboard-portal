// lib/bie/schema.ts
import { sql } from '../db'

export async function migrate() {
  await sql.transaction([
    sql`
      CREATE TABLE IF NOT EXISTS quarters (
        id SERIAL PRIMARY KEY,
        label TEXT NOT NULL,
        slug TEXT NOT NULL UNIQUE,
        is_active BOOLEAN DEFAULT false,
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `,
    sql`
      CREATE TABLE IF NOT EXISTS bie_hero (
        id SERIAL PRIMARY KEY,
        quarter_id INT REFERENCES quarters(id) ON DELETE CASCADE,
        title TEXT NOT NULL DEFAULT '',
        subtitle TEXT NOT NULL DEFAULT '',
        badge_text TEXT NOT NULL DEFAULT '',
        cta_label TEXT NOT NULL DEFAULT '',
        cta_url TEXT NOT NULL DEFAULT '#',
        image_urls JSONB NOT NULL DEFAULT '[]',
        updated_at TIMESTAMPTZ DEFAULT NOW()
      )
    `,
    sql`
      CREATE TABLE IF NOT EXISTS bie_kpis (
        id SERIAL PRIMARY KEY,
        quarter_id INT REFERENCES quarters(id) ON DELETE CASCADE,
        category TEXT NOT NULL CHECK (category IN ('creative_output', 'events_ops')),
        label TEXT NOT NULL DEFAULT '',
        value TEXT NOT NULL DEFAULT '',
        unit TEXT NOT NULL DEFAULT '',
        delta TEXT NOT NULL DEFAULT '',
        visible BOOLEAN DEFAULT true,
        sort_order INT NOT NULL DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `,
    sql`
      CREATE TABLE IF NOT EXISTS bie_benchmarks (
        id SERIAL PRIMARY KEY,
        quarter_id INT REFERENCES quarters(id) ON DELETE CASCADE,
        type TEXT NOT NULL CHECK (type IN ('quality_milestone', 'operational_metrics', 'source_ref')),
        title TEXT NOT NULL DEFAULT '',
        rows JSONB NOT NULL DEFAULT '[]',
        visible BOOLEAN DEFAULT true,
        sort_order INT NOT NULL DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `,
    sql`
      CREATE TABLE IF NOT EXISTS bie_achievements (
        id SERIAL PRIMARY KEY,
        quarter_id INT REFERENCES quarters(id) ON DELETE CASCADE,
        column_key TEXT NOT NULL CHECK (column_key IN ('principle', 'platform', 'partnership', 'process_people')),
        title TEXT NOT NULL DEFAULT '',
        description TEXT NOT NULL DEFAULT '',
        visible BOOLEAN DEFAULT true,
        sort_order INT NOT NULL DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `,
    sql`
      CREATE TABLE IF NOT EXISTS bie_adhoc (
        id SERIAL PRIMARY KEY,
        quarter_id INT REFERENCES quarters(id) ON DELETE CASCADE,
        lane TEXT NOT NULL CHECK (lane IN ('creatives', 'media', 'event_ops')),
        title TEXT NOT NULL DEFAULT '',
        pillar_start INT NOT NULL DEFAULT 1,
        pillar_end INT NOT NULL DEFAULT 2,
        color TEXT NOT NULL DEFAULT '#888888',
        visible BOOLEAN DEFAULT true,
        sort_order INT NOT NULL DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `,
    sql`
      CREATE TABLE IF NOT EXISTS bie_priorities (
        id SERIAL PRIMARY KEY,
        quarter_id INT REFERENCES quarters(id) ON DELETE CASCADE,
        title TEXT NOT NULL DEFAULT '',
        bu TEXT NOT NULL DEFAULT '',
        tags TEXT[] NOT NULL DEFAULT '{}',
        q_start INT NOT NULL DEFAULT 1,
        q_end INT NOT NULL DEFAULT 2,
        color TEXT NOT NULL DEFAULT '#888888',
        visible BOOLEAN DEFAULT true,
        sort_order INT NOT NULL DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `,
    sql`
      CREATE TABLE IF NOT EXISTS bie_innovations (
        id SERIAL PRIMARY KEY,
        quarter_id INT REFERENCES quarters(id) ON DELETE CASCADE,
        title TEXT NOT NULL DEFAULT '',
        description TEXT NOT NULL DEFAULT '',
        tags TEXT[] NOT NULL DEFAULT '{}',
        video_url TEXT,
        demo_url TEXT,
        visible BOOLEAN DEFAULT true,
        sort_order INT NOT NULL DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `,
    sql`
      CREATE TABLE IF NOT EXISTS bie_stats (
        id SERIAL PRIMARY KEY,
        quarter_id INT REFERENCES quarters(id) ON DELETE CASCADE,
        label TEXT NOT NULL DEFAULT '',
        value TEXT NOT NULL DEFAULT '',
        unit TEXT NOT NULL DEFAULT '',
        icon TEXT,
        visible BOOLEAN DEFAULT true,
        sort_order INT NOT NULL DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `,
    sql`
      CREATE TABLE IF NOT EXISTS bie_events (
        id SERIAL PRIMARY KEY,
        quarter_id INT REFERENCES quarters(id) ON DELETE CASCADE,
        title TEXT NOT NULL DEFAULT '',
        image_url TEXT,
        report_url TEXT,
        event_date DATE,
        visible BOOLEAN DEFAULT true,
        sort_order INT NOT NULL DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `,
  ])
}

export async function migrateV2() {
  // Drop old quarter-based tables in dependency order
  await sql`DROP TABLE IF EXISTS bie_events CASCADE`
  await sql`DROP TABLE IF EXISTS bie_stats CASCADE`
  await sql`DROP TABLE IF EXISTS bie_innovations CASCADE`
  await sql`DROP TABLE IF EXISTS bie_priorities CASCADE`
  await sql`DROP TABLE IF EXISTS bie_adhoc CASCADE`
  await sql`DROP TABLE IF EXISTS bie_achievements CASCADE`
  await sql`DROP TABLE IF EXISTS bie_benchmarks CASCADE`
  await sql`DROP TABLE IF EXISTS bie_kpis CASCADE`
  await sql`DROP TABLE IF EXISTS bie_hero CASCADE`
  await sql`DROP TABLE IF EXISTS quarters CASCADE`

  // Create months table
  await sql`
    CREATE TABLE IF NOT EXISTS months (
      id SERIAL PRIMARY KEY,
      label TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      year INT NOT NULL,
      month INT NOT NULL,
      is_active BOOLEAN DEFAULT false,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS bie_hero (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      title TEXT NOT NULL DEFAULT '',
      subtitle TEXT NOT NULL DEFAULT '',
      badge_text TEXT NOT NULL DEFAULT '',
      cta_label TEXT NOT NULL DEFAULT '',
      cta_url TEXT NOT NULL DEFAULT '#',
      image_urls JSONB NOT NULL DEFAULT '[]',
      updated_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS bie_kpis (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      category TEXT NOT NULL CHECK (category IN ('creative_output', 'events_ops')),
      label TEXT NOT NULL DEFAULT '',
      value TEXT NOT NULL DEFAULT '',
      unit TEXT NOT NULL DEFAULT '',
      delta TEXT NOT NULL DEFAULT '',
      visible BOOLEAN DEFAULT true,
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS bie_benchmarks (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      type TEXT NOT NULL CHECK (type IN ('quality_milestone', 'operational_metrics', 'source_ref')),
      title TEXT NOT NULL DEFAULT '',
      rows JSONB NOT NULL DEFAULT '[]',
      visible BOOLEAN DEFAULT true,
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS bie_achievements (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      column_key TEXT NOT NULL CHECK (column_key IN ('principle', 'platform', 'partnership', 'process_people')),
      title TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      visible BOOLEAN DEFAULT true,
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS bie_adhoc (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      lane TEXT NOT NULL CHECK (lane IN ('creatives', 'media', 'event_ops')),
      title TEXT NOT NULL DEFAULT '',
      pillar_start INT NOT NULL DEFAULT 1,
      pillar_end INT NOT NULL DEFAULT 2,
      color TEXT NOT NULL DEFAULT '#888888',
      visible BOOLEAN DEFAULT true,
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS bie_priorities (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      title TEXT NOT NULL DEFAULT '',
      bu TEXT NOT NULL DEFAULT '',
      tags TEXT[] NOT NULL DEFAULT '{}',
      q_start INT NOT NULL DEFAULT 1,
      q_end INT NOT NULL DEFAULT 4,
      color TEXT NOT NULL DEFAULT '#888888',
      visible BOOLEAN DEFAULT true,
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS bie_innovations (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      title TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      tags TEXT[] NOT NULL DEFAULT '{}',
      video_url TEXT,
      demo_url TEXT,
      visible BOOLEAN DEFAULT true,
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS bie_stats (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      label TEXT NOT NULL DEFAULT '',
      value TEXT NOT NULL DEFAULT '',
      unit TEXT NOT NULL DEFAULT '',
      icon TEXT,
      visible BOOLEAN DEFAULT true,
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS bie_events (
      id SERIAL PRIMARY KEY,
      month_id INT REFERENCES months(id) ON DELETE CASCADE,
      title TEXT NOT NULL DEFAULT '',
      image_url TEXT,
      report_url TEXT,
      event_date DATE,
      visible BOOLEAN DEFAULT true,
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `

  console.log('BIE schema v2 migration complete — months table active')
}

// lib/bie/queries.ts
import { unstable_noStore as noStore } from 'next/cache'
import { sql } from '@/lib/db'
import type {
  Month, BieHero, BieKpi, BieBenchmark, BieAchievement,
  BieAdhoc, BiePriority, BieInnovation, BieStat, BieEvent,
} from '@/types/bie'

export async function getMonths(): Promise<Month[]> {
  noStore()
  const rows = await sql`SELECT * FROM months ORDER BY slug DESC`
  return rows as unknown as Month[]
}

export async function getActiveMonth(): Promise<Month | null> {
  noStore()
  const rows = await sql`SELECT * FROM months WHERE is_active = true LIMIT 1`
  return (rows[0] as Month) ?? null
}

export async function getMonthBySlug(slug: string): Promise<Month | null> {
  noStore()
  const rows = await sql`SELECT * FROM months WHERE slug = ${slug} LIMIT 1`
  return (rows[0] as Month) ?? null
}

export async function getBieHero(monthId: number): Promise<BieHero | null> {
  noStore()
  const rows = await sql`SELECT * FROM bie_hero WHERE month_id = ${monthId} LIMIT 1`
  return (rows[0] as BieHero) ?? null
}

export async function getBieKpis(monthId: number): Promise<BieKpi[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM bie_kpis
    WHERE month_id = ${monthId} AND visible = true
    ORDER BY category, sort_order
  `
  return rows as unknown as BieKpi[]
}

export async function getBieBenchmarks(monthId: number): Promise<BieBenchmark[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM bie_benchmarks
    WHERE month_id = ${monthId} AND visible = true
    ORDER BY type, sort_order
  `
  return rows as unknown as BieBenchmark[]
}

export async function getBieAchievements(monthId: number): Promise<BieAchievement[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM bie_achievements
    WHERE month_id = ${monthId} AND visible = true
    ORDER BY column_key, sort_order
  `
  return rows as unknown as BieAchievement[]
}

export async function getBieAdhoc(monthId: number): Promise<BieAdhoc[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM bie_adhoc
    WHERE month_id = ${monthId} AND visible = true
    ORDER BY lane, sort_order
  `
  return rows as unknown as BieAdhoc[]
}

export async function getBiePriorities(monthId: number): Promise<BiePriority[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM bie_priorities
    WHERE month_id = ${monthId} AND visible = true
    ORDER BY sort_order
  `
  return rows as unknown as BiePriority[]
}

export async function getBieInnovations(monthId: number): Promise<BieInnovation[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM bie_innovations
    WHERE month_id = ${monthId} AND visible = true
    ORDER BY sort_order
  `
  return rows as unknown as BieInnovation[]
}

export async function getBieStats(monthId: number): Promise<BieStat[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM bie_stats
    WHERE month_id = ${monthId} AND visible = true
    ORDER BY sort_order
  `
  return rows as unknown as BieStat[]
}

export async function getBieEvents(monthId: number): Promise<BieEvent[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM bie_events
    WHERE month_id = ${monthId} AND visible = true
    ORDER BY event_date DESC NULLS LAST, sort_order
  `
  return rows as unknown as BieEvent[]
}

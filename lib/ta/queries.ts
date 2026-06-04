// lib/ta/queries.ts
import { unstable_noStore as noStore } from 'next/cache'
import { sql } from '@/lib/db'
import type { TaFunnel, TaLeadTime, TaSourceEfficiency, TaDashboardPayload } from '@/types/ta'

export async function getTaFunnel(monthId: number): Promise<TaFunnel[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM ta_funnel
    WHERE month_id = ${monthId}
    ORDER BY id
  `
  return rows as unknown as TaFunnel[]
}

export async function getTaLeadTimes(monthId: number): Promise<TaLeadTime[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM ta_lead_times
    WHERE month_id = ${monthId}
    ORDER BY id
  `
  return rows as unknown as TaLeadTime[]
}

export async function getTaSourceEfficiency(monthId: number): Promise<TaSourceEfficiency[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM ta_source_efficiency
    WHERE month_id = ${monthId}
    ORDER BY candidates_hired DESC, id
  `
  return rows as unknown as TaSourceEfficiency[]
}

export async function getTaDashboardData(monthId: number): Promise<TaDashboardPayload | null> {
  noStore()
  const rows = await sql`
    SELECT payload FROM ta_dashboard_data
    WHERE month_id = ${monthId}
    ORDER BY id DESC
    LIMIT 1
  `
  return rows.length > 0 ? (rows[0].payload as TaDashboardPayload) : null
}

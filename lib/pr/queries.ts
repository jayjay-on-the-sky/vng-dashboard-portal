// lib/pr/queries.ts
import { unstable_noStore as noStore } from 'next/cache'
import { sql } from '@/lib/db'
import type { PrDashboardPayload } from '@/types/pr'

export async function getPrDashboardData(monthId: number): Promise<PrDashboardPayload | null> {
  noStore()
  const rows = await sql`
    SELECT payload FROM pr_dashboard_data
    WHERE month_id = ${monthId}
    ORDER BY id DESC
    LIMIT 1
  `
  return rows.length > 0 ? (rows[0].payload as PrDashboardPayload) : null
}

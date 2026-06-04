/* eslint-disable @typescript-eslint/no-explicit-any */
// lib/cc/queries.ts
import { unstable_noStore as noStore } from 'next/cache'
import { sql } from '@/lib/db'
import type {
  CcOperationalMetric,
  CcProject,
  CcBudget,
  CcNextFocus,
  CcInnovation,
} from '@/types/cc'

export async function getCcMetrics(monthId: number): Promise<CcOperationalMetric[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM cc_operational_metrics
    WHERE month_id = ${monthId}
    ORDER BY sort_order ASC
  `
  return rows as unknown as CcOperationalMetric[]
}

export async function getCcProjects(monthId: number): Promise<CcProject[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM cc_projects
    WHERE month_id = ${monthId}
    ORDER BY id ASC
  `
  return (rows as any[]).map(row => ({
    ...row,
    metrics: typeof row.metrics === 'string' ? JSON.parse(row.metrics) : row.metrics,
    gains_losses: typeof row.gains_losses === 'string' ? JSON.parse(row.gains_losses) : row.gains_losses,
  })) as CcProject[]
}

export async function getCcBudget(monthId: number): Promise<CcBudget[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM cc_budget
    WHERE month_id = ${monthId}
    ORDER BY id ASC
  `
  return rows as unknown as CcBudget[]
}

export async function getCcNextFocus(monthId: number): Promise<CcNextFocus[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM cc_next_focus
    WHERE month_id = ${monthId}
    ORDER BY due_date ASC NULLS LAST, id ASC
  `
  return rows as unknown as CcNextFocus[]
}

export async function getCcInnovations(monthId: number): Promise<CcInnovation[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM cc_innovations
    WHERE month_id = ${monthId}
    ORDER BY id ASC
  `
  return rows as unknown as CcInnovation[]
}

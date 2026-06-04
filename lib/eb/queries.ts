/* eslint-disable @typescript-eslint/no-explicit-any */
// lib/eb/queries.ts
import { unstable_noStore as noStore } from 'next/cache'
import { sql } from '@/lib/db'
import type {
  EbSnapshot,
  EbAreaHighlight,
  EbVnuItem,
  EbChannelPerformance,
  EbProject,
  EbUpcoming
} from '@/types/eb'

export async function getEbSnapshot(monthId: number): Promise<EbSnapshot | null> {
  noStore()
  const rows = await sql`
    SELECT * FROM eb_snapshot
    WHERE month_id = ${monthId}
    LIMIT 1
  `
  if (rows.length === 0) return null
  return rows[0] as unknown as EbSnapshot
}

export async function getEbAreaHighlights(monthId: number): Promise<EbAreaHighlight[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM eb_area_highlights
    WHERE month_id = ${monthId}
    ORDER BY id ASC
  `
  return (rows as any[]).map(row => ({
    ...row,
    custom_json: typeof row.custom_json === 'string' ? JSON.parse(row.custom_json) : row.custom_json,
  })) as EbAreaHighlight[]
}

export async function getEbVnu(monthId: number): Promise<EbVnuItem[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM eb_vnu
    WHERE month_id = ${monthId}
    ORDER BY sort_order ASC, id ASC
  `
  return (rows as any[]).map(row => ({
    ...row,
    details_json: typeof row.details_json === 'string' ? JSON.parse(row.details_json) : row.details_json,
    timeline_json: typeof row.timeline_json === 'string' ? JSON.parse(row.timeline_json) : row.timeline_json,
  })) as EbVnuItem[]
}

export async function getEbChannelPerformance(monthId: number): Promise<EbChannelPerformance[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM eb_channel_performance
    WHERE month_id = ${monthId}
    ORDER BY id ASC
  `
  return (rows as any[]).map(row => ({
    ...row,
    custom_row_json: typeof row.custom_row_json === 'string' ? JSON.parse(row.custom_row_json) : row.custom_row_json,
  })) as EbChannelPerformance[]
}

export async function getEbProjects(monthId: number): Promise<EbProject[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM eb_projects
    WHERE month_id = ${monthId}
    ORDER BY id ASC
  `
  return (rows as any[]).map(row => ({
    ...row,
    kpis_json: typeof row.kpis_json === 'string' ? JSON.parse(row.kpis_json) : row.kpis_json,
  })) as EbProject[]
}

export async function getEbUpcoming(monthId: number): Promise<EbUpcoming[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM eb_upcoming
    WHERE month_id = ${monthId}
    ORDER BY id ASC
  `
  return rows as unknown as EbUpcoming[]
}

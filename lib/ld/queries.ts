/* eslint-disable @typescript-eslint/no-explicit-any */
// lib/ld/queries.ts
import { unstable_noStore as noStore } from 'next/cache'
import { sql } from '@/lib/db'
import type { LdSnapshot, LdAimpower, LdHrbpUpdates, LdHiring, LdNextFocus } from '@/types/ld'

export async function getLdSnapshot(monthId: number): Promise<LdSnapshot[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM ld_snapshot
    WHERE month_id = ${monthId}
    ORDER BY id
  `
  return rows as unknown as LdSnapshot[]
}

export async function getLdAimpower(monthId: number): Promise<LdAimpower[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM ld_aimpower
    WHERE month_id = ${monthId}
    ORDER BY id
  `
  // Ensure that competencies and phases are parsed properly if returned as JSON strings
  return (rows as any[]).map(row => ({
    ...row,
    competencies: typeof row.competencies === 'string' ? JSON.parse(row.competencies) : row.competencies,
    phases: typeof row.phases === 'string' ? JSON.parse(row.phases) : row.phases,
  })) as LdAimpower[]
}

export async function getLdHrbpUpdates(monthId: number): Promise<LdHrbpUpdates[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM ld_hrbp_updates
    WHERE month_id = ${monthId}
    ORDER BY id
  `
  return (rows as any[]).map(row => ({
    ...row,
    operational_focus: typeof row.operational_focus === 'string' ? JSON.parse(row.operational_focus) : row.operational_focus,
  })) as LdHrbpUpdates[]
}

export async function getLdHiring(monthId: number): Promise<LdHiring[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM ld_hiring
    WHERE month_id = ${monthId}
    ORDER BY id
  `
  return rows as unknown as LdHiring[]
}

export async function getLdNextFocus(monthId: number): Promise<LdNextFocus[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM ld_next_focus
    WHERE month_id = ${monthId}
    ORDER BY id
  `
  return rows as unknown as LdNextFocus[]
}

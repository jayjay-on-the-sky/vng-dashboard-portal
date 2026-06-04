// lib/hrms/queries.ts
import { unstable_noStore as noStore } from 'next/cache'
import { sql } from '@/lib/db'
import type { 
  HrmsHeadcount, 
  HrmsOccupancy, 
  HrmsAsset,
  HrmsWorkforceSnapshot,
  HrmsBuMetrics,
  HrmsJobFamilyMetrics,
  HrmsAtsMilestone,
  HrmsAtsDecision,
  HrmsAtsActionPlan,
  HrmsAtsRecap
} from '@/types/hrms'

export async function getHrmsHeadcount(monthId: number): Promise<HrmsHeadcount[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM hrms_headcount
    WHERE month_id = ${monthId}
    ORDER BY active_count DESC, id
  `
  return rows as unknown as HrmsHeadcount[]
}

export async function getHrmsOccupancy(monthId: number): Promise<HrmsOccupancy[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM hrms_occupancy
    WHERE month_id = ${monthId}
    ORDER BY id
  `
  return rows as unknown as HrmsOccupancy[]
}

export async function getHrmsAssets(monthId: number): Promise<HrmsAsset[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM hrms_assets
    WHERE month_id = ${monthId}
    ORDER BY id
  `
  return rows as unknown as HrmsAsset[]
}

// ==================== NEW QUERIES FOR PHASE 7 ====================

export async function getHrmsWorkforceSnapshot(monthId: number): Promise<HrmsWorkforceSnapshot | null> {
  noStore()
  const rows = await sql`
    SELECT * FROM hrms_workforce_snapshot
    WHERE month_id = ${monthId}
    LIMIT 1
  `
  return rows.length > 0 ? (rows[0] as unknown as HrmsWorkforceSnapshot) : null
}

export async function getHrmsBuMetrics(monthId: number): Promise<HrmsBuMetrics[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM hrms_bu_metrics
    WHERE month_id = ${monthId}
    ORDER BY sort_order ASC, bu_name ASC
  `
  return rows as unknown as HrmsBuMetrics[]
}

export async function getHrmsJobFamilyMetrics(monthId: number): Promise<HrmsJobFamilyMetrics[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM hrms_job_family_metrics
    WHERE month_id = ${monthId}
    ORDER BY turnover_pct DESC, jf_name ASC
  `
  return rows as unknown as HrmsJobFamilyMetrics[]
}

export async function getHrmsAtsMilestones(monthId: number): Promise<HrmsAtsMilestone[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM hrms_ats_milestones
    WHERE month_id = ${monthId}
    ORDER BY is_revised ASC, sort_order ASC
  `
  return rows as unknown as HrmsAtsMilestone[]
}

export async function getHrmsAtsDecisions(monthId: number): Promise<HrmsAtsDecision[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM hrms_ats_decisions
    WHERE month_id = ${monthId}
    ORDER BY sort_order ASC
  `
  return rows as unknown as HrmsAtsDecision[]
}

export async function getHrmsAtsActionPlan(monthId: number): Promise<HrmsAtsActionPlan[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM hrms_ats_action_plan
    WHERE month_id = ${monthId}
    ORDER BY sort_order ASC
  `
  return rows as unknown as HrmsAtsActionPlan[]
}

export async function getHrmsAtsRecap(monthId: number): Promise<HrmsAtsRecap | null> {
  noStore()
  const rows = await sql`
    SELECT * FROM hrms_ats_recap
    WHERE month_id = ${monthId}
    LIMIT 1
  `
  return rows.length > 0 ? (rows[0] as unknown as HrmsAtsRecap) : null
}


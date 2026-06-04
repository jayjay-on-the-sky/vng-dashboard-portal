// types/hrms.ts

export interface HrmsHeadcount {
  id: number
  month_id: number
  department: string
  active_count: number
  joiners: number
  leavers: number
  created_at?: string
}

export interface HrmsOccupancy {
  id: number
  month_id: number
  office_location: string
  total_desks: number
  occupied_desks: number
  created_at?: string
}

export interface HrmsAsset {
  id: number
  month_id: number
  asset_type: string
  total_inventory: number
  assigned_count: number
  created_at?: string
}

// ==================== NEW TYPES FOR PHASE 7 ====================

export interface HrmsWorkforceSnapshot {
  id: number
  month_id: number
  net_headcount: number
  net_forecast: number
  gross_headcount: number
  gross_annual_plan: number
  vietnam_count: number
  overseas_count: number
  gender_split: {
    male: number
    female: number
  }
  age_split: Record<string, number>
  level_split: Record<string, number>
  seniority_split: Record<string, number>
  exits_ytd: number
  exits_voluntary: number
  exits_involuntary: number
  turnover_ytd_pct: number
  highest_bu_turnover: string
  highest_bu_turnover_pct: number
  highest_jf_turnover: string
  highest_jf_turnover_pct: number
  created_at?: string
}

export interface HrmsBuMetrics {
  id: number
  month_id: number
  bu_name: string
  net_hc: number
  gross_hc: number
  plan_hc: number
  forecast_hc: number
  plan_cost: number
  forecast_cost: number
  voluntary_exits: number
  involuntary_exits: number
  turnover_pct: number
  sort_order: number
  created_at?: string
}

export interface HrmsJobFamilyMetrics {
  id: number
  month_id: number
  jf_name: string
  gross_hc: number
  voluntary_exits: number
  involuntary_exits: number
  turnover_pct: number
  created_at?: string
}

export interface HrmsAtsMilestone {
  id: number
  month_id: number
  milestone_date: string
  title: string
  description: string
  status: 'done' | 'fail' | 'upcoming'
  is_revised: boolean
  sort_order: number
  created_at?: string
}

export interface HrmsAtsDecision {
  id: number
  month_id: number
  decision_date: string
  title: string
  description: string
  status_icon: 'success' | 'failure' | 'alert' | 'info'
  sort_order: number
  created_at?: string
}

export interface HrmsAtsActionPlan {
  id: number
  month_id: number
  plan_date: string
  activity: string
  responsibility: string
  badge_text: string
  badge_type: 'critical' | 'important' | 'review' | 'validation' | 'final' | 'golive'
  sort_order: number
  created_at?: string
}

export interface RootCauseItem {
  title: string
  desc: string
  icon: string
}

export interface EscalationItem {
  severity: 'red' | 'yellow' | 'blue'
  title: string
  desc: string
}

export interface SuccessCriteriaItem {
  title: string
  desc: string
  checked: boolean
}

export interface HrmsAtsRecap {
  id: number
  month_id: number
  pentest_status: string
  biz_verify_status: string
  rehearsal_r3_status: string
  root_causes: RootCauseItem[]
  commitments: string[]
  success_criteria: SuccessCriteriaItem[]
  escalation_protocol: EscalationItem[]
  created_at?: string
}


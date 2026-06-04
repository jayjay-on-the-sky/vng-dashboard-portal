// types/eb.ts

export interface EbSnapshot {
  id: number
  month_id: number
  new_followers: string
  social_er: string
  internal_reach: string
  partners_engaged: number
  multiple_projects: number
  key_projects_transformation: string
}

export interface EbAreaHighlight {
  id: number
  month_id: number
  area: 'Brand Communication' | 'Employee Communication' | 'Talent Engagement' | 'Brand & Culture'
  followers_growth: number
  total_reach: number
  engagement_rate: string
  video_views: string
  active_projects: number
  open_rate?: string
  satisfaction?: string
  custom_json?: Record<string, any>
}

export interface EbVnuItem {
  id: number
  month_id: number
  category: 'co_education' | 'game_industry' | 'saih' | 'china_trip'
  title: string
  status: string
  expected_count?: string
  details_json?: Record<string, any>
  timeline_json?: string[]
  sort_order: number
}

export interface EbChannelPerformance {
  id: number
  month_id: number
  category: 'bc_social' | 'ec_ic' | 'ebbp_social' | 'ebbp_employee'
  metric_name: string
  fb_corp?: string
  li_corp?: string
  fb_lav?: string
  tt_lav?: string
  ig_lav?: string
  yt_lav?: string
  ic_reach_views?: string
  custom_row_json?: Record<string, any>
}

export interface EbProject {
  id: number
  month_id: number
  area: 'Brand Com' | 'Employee Com' | 'Talent Engagement' | 'Brand & Culture'
  name: string
  status: 'Completed' | 'Ongoing'
  description: string
  kpis_json: string[]
}

export interface EbUpcoming {
  id: number
  month_id: number
  area: 'BC' | 'EC' | 'TE' | 'B&C'
  project_name: string
  priority: string
  timeline: string
  next_steps: string
}

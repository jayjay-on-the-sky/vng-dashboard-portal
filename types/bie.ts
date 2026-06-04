// types/bie.ts

export interface Month {
  id: number
  label: string       // "May 2026"
  slug: string        // "2026-05"
  year: number        // 2026
  month: number       // 5 (1-indexed)
  is_active: boolean
  created_at: string
}

export interface BieHero {
  id: number
  month_id: number
  title: string
  subtitle: string
  badge_text: string
  cta_label: string
  cta_url: string
  image_urls: string[]
  updated_at: string
}

export interface BieKpi {
  id: number
  month_id: number
  category: 'creative_output' | 'events_ops'
  label: string
  value: string
  unit: string
  delta: string
  visible: boolean
  sort_order: number
}

export interface BieBenchmarkRow {
  [key: string]: string
}

export interface BieBenchmark {
  id: number
  month_id: number
  type: 'quality_milestone' | 'operational_metrics' | 'source_ref'
  title: string
  rows: BieBenchmarkRow[]
  visible: boolean
  sort_order: number
}

export interface BieAchievement {
  id: number
  month_id: number
  column_key: 'principle' | 'platform' | 'partnership' | 'process_people'
  title: string
  description: string
  visible: boolean
  sort_order: number
}

export interface BieAdhoc {
  id: number
  month_id: number
  lane: 'creatives' | 'media' | 'event_ops'
  title: string
  pillar_start: number
  pillar_end: number
  color: string
  visible: boolean
  sort_order: number
}

export interface BiePriority {
  id: number
  month_id: number
  title: string
  bu: string
  tags: string[]
  q_start: number
  q_end: number
  color: string
  visible: boolean
  sort_order: number
}

export interface BieInnovation {
  id: number
  month_id: number
  title: string
  description: string
  tags: string[]
  video_url: string | null
  demo_url: string | null
  visible: boolean
  sort_order: number
}

export interface BieStat {
  id: number
  month_id: number
  label: string
  value: string
  unit: string
  icon: string | null
  visible: boolean
  sort_order: number
}

export interface BieEvent {
  id: number
  month_id: number
  title: string
  image_url: string | null
  report_url: string | null
  event_date: string | null
  visible: boolean
  sort_order: number
}

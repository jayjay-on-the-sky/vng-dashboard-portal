// types/ld.ts
export interface LdSnapshot {
  id: number
  month_id: number
  ai_adoption: string
  ai_adoption_desc: string
  hiring_status: string
  hiring_status_desc: string
  reporting_efficiency: string
  reporting_efficiency_desc: string
  self_learning: string
  self_learning_desc: string
  created_at?: string
}

export interface LdCompetency {
  name: string
  desc: string
}

export interface LdPhase {
  title: string
  bullets: string[]
}

export interface LdAimpower {
  id: number
  month_id: number
  program_name: string
  tagline: string
  competencies: LdCompetency[]
  phases: LdPhase[]
  created_at?: string
}

export interface LdOperationalFocus {
  title: string
  desc: string
}

export interface LdHrbpUpdates {
  id: number
  month_id: number
  partnership_insight: string
  operational_focus: LdOperationalFocus[]
  created_at?: string
}

export interface LdHiring {
  id: number
  month_id: number
  job_family: string
  target: number
  onboarded: number
  created_at?: string
}

export interface LdNextFocus {
  id: number
  month_id: number
  category: string
  description: string
  created_at?: string
}

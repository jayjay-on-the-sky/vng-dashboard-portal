// types/cc.ts

export interface CcOperationalMetric {
  id: number
  month_id: number
  channel: string
  metric_name: string
  metric_value: string
  vs_prior?: string
  details?: string
  sort_order: number
}

export interface CcProjectGainsLosses {
  gains: string[]
  losses: string[]
  watches: string[]
}

export interface CcProject {
  id: number
  month_id: number
  name: string
  code: string
  status: 'Done' | 'In Progress'
  description: string
  metrics: Record<string, any>
  gains_losses: CcProjectGainsLosses
  next_milestone: string
}

export interface CcBudget {
  id: number
  month_id: number
  category: string
  spent_amount: number
  allocated_amount: number
  details?: string
}

export interface CcNextFocus {
  id: number
  month_id: number
  category: string
  task_name: string
  details?: string
  due_date?: string
}

export interface CcInnovation {
  id: number
  month_id: number
  type: 'Process Change' | 'AI in Practice'
  title: string
  description: string
  owner?: string
  outcome?: string
  learnings?: string
}

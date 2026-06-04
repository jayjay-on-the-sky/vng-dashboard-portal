// types/cb.ts

export interface CbBudgetActual {
  id: number
  month_id: number
  expense_category: string
  budget_amount: number
  actual_amount: number
  created_at?: string
}

export interface CbSalaryBenchmark {
  id: number
  month_id: number
  job_role: string
  min_salary: number
  median_salary: number
  max_salary: number
  market_p50: number
  market_p75: number
  created_at?: string
}

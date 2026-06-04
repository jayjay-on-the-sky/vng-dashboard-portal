// lib/cb/queries.ts
import { unstable_noStore as noStore } from 'next/cache'
import { sql } from '@/lib/db'
import type { CbBudgetActual, CbSalaryBenchmark } from '@/types/cb'

export async function getCbBudgetActual(monthId: number): Promise<CbBudgetActual[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM cb_budget_actual
    WHERE month_id = ${monthId}
    ORDER BY id
  `
  return rows as unknown as CbBudgetActual[]
}

export async function getCbSalaryBenchmarks(monthId: number): Promise<CbSalaryBenchmark[]> {
  noStore()
  const rows = await sql`
    SELECT * FROM cb_salary_benchmarks
    WHERE month_id = ${monthId}
    ORDER BY median_salary DESC, id
  `
  return rows as unknown as CbSalaryBenchmark[]
}

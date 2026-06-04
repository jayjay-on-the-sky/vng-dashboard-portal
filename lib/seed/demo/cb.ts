import { sql } from '@/lib/db'

export async function seedDemoCb(mayId: number) {
  const budget = [
    { department: 'Technology',    budget_amount: 5000000, actual_amount: 4800000 },
    { department: 'Sales',         budget_amount: 3000000, actual_amount: 2900000 },
    { department: 'Operations/HR', budget_amount: 1500000, actual_amount: 1450000 },
  ]
  for (const b of budget) {
    const variance = b.actual_amount - b.budget_amount
    const variance_pct = Math.round((variance / b.budget_amount) * 100 * 10) / 10
    await sql`INSERT INTO cb_budget_actual (month_id, department, budget_amount, actual_amount, variance_amount, variance_pct)
               VALUES (${mayId}, ${b.department}, ${b.budget_amount}, ${b.actual_amount}, ${variance}, ${variance_pct})
               ON CONFLICT (month_id, department) DO NOTHING`
  }
}

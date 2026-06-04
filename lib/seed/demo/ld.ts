import { sql } from '@/lib/db'

export async function seedDemoLd(mayId: number) {
  await sql`INSERT INTO ld_snapshot (month_id, total_participants, programs_run, completion_rate, nps_score)
             VALUES (${mayId}, 200, 8, 85.0, 4.2)
             ON CONFLICT (month_id) DO NOTHING`

  const programs = [
    { initiative_name: 'Demo AI Literacy Programme', participants: 80, completion_pct: 90, status: 'Active' },
    { initiative_name: 'Demo Leadership Track',       participants: 30, completion_pct: 60, status: 'Active' },
  ]
  for (const p of programs) {
    await sql`INSERT INTO ld_aimpower (month_id, initiative_name, participants, completion_pct, status)
               VALUES (${mayId}, ${p.initiative_name}, ${p.participants}, ${p.completion_pct}, ${p.status})
               ON CONFLICT (month_id, initiative_name) DO NOTHING`
  }
}

import { sql } from '@/lib/db'

export async function seedDemoPr(mayId: number) {
  const payload = {
    snapshot: { total_mentions: 100, positive_pct: 70, neutral_pct: 22, negative_pct: 8, share_of_voice: 30 },
    channels: [
      { channel_name: 'Online News', articles: 50, reach: 200000, tone: 'Positive' },
      { channel_name: 'Social',      articles: 35, reach: 120000, tone: 'Positive' },
    ],
    highlights: { whats_working: ['Demo: good coverage'], watch_out: ['Demo: monitor topic X'] },
  }
  await sql`INSERT INTO pr_dashboard_data (month_id, payload)
             VALUES (${mayId}, ${JSON.stringify(payload)})
             ON CONFLICT (month_id) DO NOTHING`
}

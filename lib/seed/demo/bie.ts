import { sql } from '@/lib/db'

export async function seedDemoBie(mayId: number) {
  await sql`INSERT INTO bie_hero (month_id, title, subtitle, badge_text, cta_label, cta_url, image_urls)
             VALUES (${mayId}, 'BIE Demo Report', 'Business Intelligence & Experience — Demo Month',
                    'Demo Report', 'View Showreel', '#', '{}')
             ON CONFLICT (month_id) DO NOTHING`

  const kpis = [
    { cat: 'creative_output', label: 'Total Projects',   value: '40', unit: '',      delta: '+5 vs prior', ord: 0 },
    { cat: 'creative_output', label: 'Campaigns',        value: '10', unit: '',      delta: '+2',           ord: 1 },
    { cat: 'creative_output', label: 'Assets Produced',  value: '280', unit: '',     delta: '+30',          ord: 2 },
    { cat: 'creative_output', label: 'Avg Turnaround',   value: '3.5', unit: 'days', delta: '-0.3',         ord: 3 },
    { cat: 'events_ops',      label: 'Events Delivered', value: '6',  unit: '',      delta: '+1',           ord: 0 },
    { cat: 'events_ops',      label: 'Total Attendees',  value: '1800', unit: '',    delta: '+200',         ord: 1 },
    { cat: 'events_ops',      label: 'Satisfaction',     value: '4.5', unit: '/5',   delta: '+0.1',         ord: 2 },
  ]
  for (const k of kpis) {
    await sql`INSERT INTO bie_kpis (month_id, category, label, value, unit, delta, sort_order, visible)
               VALUES (${mayId}, ${k.cat}, ${k.label}, ${k.value}, ${k.unit}, ${k.delta}, ${k.ord}, true)
               ON CONFLICT (month_id, category, label) DO NOTHING`
  }

  await sql`INSERT INTO bie_stats (month_id, label, value, unit, sort_order, visible)
             VALUES (${mayId}, 'Projects Completed', '40', 'projects', 0, true)
             ON CONFLICT (month_id, label) DO NOTHING`
}

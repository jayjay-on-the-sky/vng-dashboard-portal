import { sql } from '@/lib/db'

export async function seedDemoCc(mayId: number) {
  const metrics = [
    { channel: 'Annual Report — Digital', metric_name: 'Landing Page Views', metric_value: '7000', vs_prior: '+20% YoY', details: 'Demo value.', ord: 0 },
    { channel: 'Social — LinkedIn',       metric_name: 'Reach / Engagements', metric_value: '8000 / 900', vs_prior: '—', details: 'Engagement Rate: 11%', ord: 1 },
    { channel: 'Corporate Tours',         metric_name: 'Tours Hosted',        metric_value: '4',    vs_prior: '—', details: 'Demo tours.', ord: 2 },
  ]
  for (const m of metrics) {
    await sql`INSERT INTO cc_operational_metrics (month_id, channel, metric_name, metric_value, vs_prior, details, sort_order)
               VALUES (${mayId}, ${m.channel}, ${m.metric_name}, ${m.metric_value}, ${m.vs_prior}, ${m.details}, ${m.ord})
               ON CONFLICT (month_id, channel, metric_name) DO NOTHING`
  }

  const projects = [
    { name: 'Demo Project Alpha', code: 'FC', status: 'In Progress', description: 'Demo project description.', metrics: { Status: 'On Track' }, gains_losses: { gains: ['Demo gain 1'], losses: [], watches: ['Demo watch'] }, next_milestone: 'Demo milestone.' },
    { name: 'Demo Project Beta',  code: 'OP', status: 'Done',        description: 'Another demo project.',    metrics: { Delivered: 'Yes'      }, gains_losses: { gains: ['Completed'],   losses: [], watches: []             }, next_milestone: 'Archived.' },
  ]
  for (const p of projects) {
    await sql`INSERT INTO cc_projects (month_id, name, code, status, description, metrics, gains_losses, next_milestone)
               VALUES (${mayId}, ${p.name}, ${p.code}, ${p.status}, ${p.description},
                       ${JSON.stringify(p.metrics)}, ${JSON.stringify(p.gains_losses)}, ${p.next_milestone})
               ON CONFLICT (month_id, name) DO NOTHING`
  }
}

import { sql } from '@/lib/db'

export async function seedDemoTa(mayId: number) {
  // Funnel — clearly fake round numbers
  const funnel = [
    { stage: 'Applied',   count: 800  },
    { stage: 'Screened',  count: 320  },
    { stage: 'Interview', count: 120  },
    { stage: 'Offered',   count: 30   },
    { stage: 'Hired',     count: 24   },
  ]
  for (const { stage, count } of funnel) {
    await sql`INSERT INTO ta_funnel (month_id, stage, candidate_count)
               VALUES (${mayId}, ${stage}, ${count})
               ON CONFLICT (month_id, stage) DO NOTHING`
  }

  const leadTimes = [
    { stage: 'Screening stage',      avg_days: 4.0 },
    { stage: 'Technical interview',  avg_days: 7.0 },
    { stage: 'Executive interview',  avg_days: 5.0 },
    { stage: 'Offer delivery',       avg_days: 3.0 },
  ]
  for (const lt of leadTimes) {
    await sql`INSERT INTO ta_lead_times (month_id, stage, avg_days)
               VALUES (${mayId}, ${lt.stage}, ${lt.avg_days})
               ON CONFLICT (month_id, stage) DO NOTHING`
  }

  const sources = [
    { source_name: 'Job Portal A',       candidates_hired: 10, conversion_rate: 3.0, cost_per_hire: 600 },
    { source_name: 'Employee Referral',  candidates_hired: 8,  conversion_rate: 12.0, cost_per_hire: 150 },
    { source_name: 'Company Careers',    candidates_hired: 4,  conversion_rate: 2.0, cost_per_hire: 80  },
    { source_name: 'External Agency',    candidates_hired: 2,  conversion_rate: 7.0, cost_per_hire: 3000},
  ]
  for (const s of sources) {
    await sql`INSERT INTO ta_source_efficiency (month_id, source_name, candidates_hired, conversion_rate, cost_per_hire)
               VALUES (${mayId}, ${s.source_name}, ${s.candidates_hired}, ${s.conversion_rate}, ${s.cost_per_hire})
               ON CONFLICT (month_id, source_name) DO NOTHING`
  }

  const payload = {
    kpis: { totalOffers: 80, inProgress: 20, overdue: 1, avgSla: 19.0, surveyScore: 4.5, surveyResponses: 20 },
    charts: {
      offersByBu: [
        { bu: 'BU-Alpha', offers: 35 }, { bu: 'BU-Beta', offers: 28 },
        { bu: 'BU-Gamma', offers: 12 }, { bu: 'BU-Delta', offers: 5  },
      ],
      monthlyTrend: [
        { month: 'Jan', offers: 10 }, { month: 'Feb', offers: 14 },
        { month: 'Mar', offers: 22 }, { month: 'Apr', offers: 30 },
        { month: 'May', offers: 14 },
      ],
    },
    highlights: {
      whatsWorking: ['Demo: Channel A performing well', 'Demo: SLA improving'],
      watchOut:     ['Demo: BU-Beta SLA above average'],
      keyInsight:   ['Demo: Referral channel highest conversion rate'],
    },
    programs: {
      referralProgram: {
        participants: 200, offers: 40, description: 'Demo referral programme.',
        nextSteps: 'Scale adoption and optimise reward structure.',
      },
    },
  }
  await sql`INSERT INTO ta_dashboard_data (month_id, payload)
             VALUES (${mayId}, ${JSON.stringify(payload)})
             ON CONFLICT (month_id) DO NOTHING`
}

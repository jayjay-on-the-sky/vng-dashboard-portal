// types/ta.ts

export interface TaFunnel {
  id: number
  month_id: number
  stage: 'Applied' | 'Screened' | 'Interview' | 'Offered' | 'Hired'
  candidate_count: number
  created_at?: string
}

export interface TaLeadTime {
  id: number
  month_id: number
  stage: string
  avg_days: number
  created_at?: string
}

export interface TaSourceEfficiency {
  id: number
  month_id: number
  source_name: string
  candidates_hired: number
  conversion_rate: number // conversion rate in %
  cost_per_hire: number    // in USD
  created_at?: string
}

export interface TaDashboardPayload {
  kpis: {
    totalOffers: number
    inProgress: number
    overdue: number
    avgSla: number
    surveyScore: number
    surveyResponses: number
    overdueDetail: string
  }
  charts: {
    offersByBu: { bu: string; offers: number }[]
    offersBreakdown: { bu: string; newHc: number; replacement: number }[]
    slaByBu: { bu: string; days: number; status: string }[]
    surveyByBu: { bu: string; score: number; rating: string }[]
    offersBySource: { source: string; count: number }[]
    offersByLevel: { level: string; count: number }[]
    offersByJobFamily: any[]
    inProgressReason: { bu: string; newHc: number; replacement: number; total: number }[]
    inProgressByLevel: any[]
    inProgressByJobFamily: any[]
    monthlyTrend: { month: string; offers: number }[]
    monthlyByBu: any[]
  }
  highlights: {
    whatsWorking: string[]
    watchOut: string[]
    keyInsight: string[]
  }
  programs: {
    matchmaker: {
      participants: number
      offers: number
      taCorpOffers: number
      taShare: number
      payoutCases: number
      payoutAmount: string
      description: string
      referralByBu: { bu: string; referrals: number; offers: number | null }[]
      nextSteps: string
    }
    careerTour: {
      totalData: number
      universities: number
      techProfiles: number
      techPct: number
      nonTechProfiles: number
      nonTechPct: number
      fresherReady: number
      fresherPct: number
      description: string
      bySchool: any[]
      byGradYear: any[]
      topTechSchools: any[]
      topNonTechSchools: any[]
      whatsWorking: string[]
      areasToWatch: string[]
      nextMilestone: string
    }
    ntuPartnership: {
      status: string
      description: string
      internOnboarded: number
      busScreened: number
      onboarded: any[]
      highlights: string[]
      areasToWatch: string[]
      nextMilestone: string
    }
  }
}

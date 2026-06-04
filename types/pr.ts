// types/pr.ts

export interface PrKpis {
  totalProjects: number;
  totalArticles: number;
  pressReleases: number;
  mediaValue: string;
  earnedRate: string;
  averageRoi: string;
  highestRoi: string;
  positiveSentiment: string;
}

export interface PrMetricList {
  topTierOutlets: string;
  fanpageFeatures: string;
  internationalArticles: string;
  tvBroadcasts: string;
  articlesViaPr: number;
  articlesPitching: number;
  articlesBooking: number;
  articlesEarned: number;
}

export interface PrHighlight {
  id: string;
  label: string;
  title: string;
  body: string;
  metric: string;
  metricSub: string;
  type: 'star' | 'green-accent' | 'default';
}

export interface PrFanpageHighlight {
  label: string;
  title: string;
  body: string;
  instances: { val: string; label: string }[];
  footerNote: string;
}

export interface PrProject {
  id: string;
  name: string;
  date: string;
  totalArticles: number;
  articleSub: string;
  pills: { label: string; type: 'pr' | 'earned' | 'booking' | 'pitching' }[];
  description: string;
  mediaValue: string;
  positiveSentiment: string;
  topTier: string;
  colorType: 'orange' | 'purple' | 'gold' | 'blue' | 'teal';
}

export interface PrRoiRow {
  project: string;
  mediaValue: string;
  estSpend: string;
  roiPct: number;
  roiLabel: string;
  earnedRate: string;
}

export interface PrDashboardPayload {
  kpis: PrKpis;
  metricList: PrMetricList;
  mediaValueBox: { val: string; sub: string };
  fanpageHighlight: PrFanpageHighlight;
  highlights: PrHighlight[];
  projects: PrProject[];
  roiTable: PrRoiRow[];
  charts: {
    formatBreakdown: {
      prPitching: number;
      earned: number;
      booking: number;
    };
    mediaValueByProject: {
      labels: string[];
      values: number[];
    };
  };
}

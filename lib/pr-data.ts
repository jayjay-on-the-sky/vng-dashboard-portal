// lib/pr-data.ts
// DEMO DATA — replace with real values via the admin panel.
export const mockPrDashboardData = [
  {
    snapshot: {
      total_media_mentions: 120,
      positive_sentiment_pct: 72,
      neutral_sentiment_pct: 20,
      negative_sentiment_pct: 8,
      share_of_voice_pct: 34,
      top_outlet: 'Demo Media Outlet',
    },
    channels: [
      { channel_name: 'Online News', articles: 55, reach: 280000, tone: 'Positive' },
      { channel_name: 'Social Media', articles: 40, reach: 150000, tone: 'Positive' },
      { channel_name: 'Print', articles: 25, reach: 80000, tone: 'Neutral' },
    ],
    highlights: {
      whats_working: [
        'Demo highlight 1 — strong positive coverage trend',
        'Demo highlight 2 — improving share of voice',
      ],
      watch_out: [
        'Demo watch-out 1 — monitor sentiment in segment X',
      ],
    },
  },
]

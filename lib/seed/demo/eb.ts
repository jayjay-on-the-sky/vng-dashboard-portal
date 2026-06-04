import { sql } from '@/lib/db'

export async function seedDemoEb(mayId: number) {
  await sql`INSERT INTO eb_snapshot (month_id, total_reach, new_followers, engagement_rate, content_pieces, applicants_from_eb)
             VALUES (${mayId}, 50000, 400, 5.2, 20, 180)
             ON CONFLICT (month_id) DO NOTHING`

  const channels = [
    { platform: 'LinkedIn',  reach: 30000, impressions: 55000, engagement_rate: 5.5, followers_gained: 250, content_count: 12 },
    { platform: 'Facebook',  reach: 20000, impressions: 38000, engagement_rate: 4.8, followers_gained: 150, content_count: 8  },
  ]
  for (const c of channels) {
    await sql`INSERT INTO eb_channel_performance (month_id, platform, reach, impressions, engagement_rate, followers_gained, content_count)
               VALUES (${mayId}, ${c.platform}, ${c.reach}, ${c.impressions}, ${c.engagement_rate}, ${c.followers_gained}, ${c.content_count})
               ON CONFLICT (month_id, platform) DO NOTHING`
  }
}

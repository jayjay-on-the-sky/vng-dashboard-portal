// lib/seed.ts
// Populates the database with DEMO data for development.
// Run: npm run seed
// All data is fictional and safe to commit to GitHub.

import { sql } from '@/lib/db'
import { migrateV2   } from '@/lib/bie/schema'
import { migrateTa   } from '@/lib/ta/schema'
import { migrateHrms } from '@/lib/hrms/schema'
import { migrateCb   } from '@/lib/cb/schema'
import { migrateCc   } from '@/lib/cc/schema'
import { migrateEb   } from '@/lib/eb/schema'
import { migratePr   } from '@/lib/pr/schema'
import { migrateLd   } from '@/lib/ld/schema'

import { seedDemoBie  } from './seed/demo/bie'
import { seedDemoTa   } from './seed/demo/ta'
import { seedDemoHrms } from './seed/demo/hrms'
import { seedDemoCb   } from './seed/demo/cb'
import { seedDemoCc   } from './seed/demo/cc'
import { seedDemoEb   } from './seed/demo/eb'
import { seedDemoPr   } from './seed/demo/pr'
import { seedDemoLd   } from './seed/demo/ld'

const MONTHS = [
  { label: 'March 2026', slug: '2026-03', year: 2026, month: 3, is_active: false },
  { label: 'April 2026', slug: '2026-04', year: 2026, month: 4, is_active: false },
  { label: 'May 2026',   slug: '2026-05', year: 2026, month: 5, is_active: true  },
]

async function seed() {
  console.log('Running schema migrations...')
  await migrateV2(); await migrateTa();   await migrateHrms()
  await migrateCb(); await migrateCc();   await migrateEb()
  await migratePr(); await migrateLd()

  console.log('Inserting months...')
  for (const m of MONTHS) {
    await sql`INSERT INTO months (label, slug, year, month, is_active)
               VALUES (${m.label}, ${m.slug}, ${m.year}, ${m.month}, ${m.is_active})
               ON CONFLICT (slug) DO NOTHING`
  }

  const [{ id: mayId }] = await sql`SELECT id FROM months WHERE slug = '2026-05'` as { id: number }[]

  console.log('Seeding DEMO data for all 8 teams...')
  await seedDemoBie(mayId)
  await seedDemoTa(mayId)
  await seedDemoHrms(mayId)
  await seedDemoCb(mayId)
  await seedDemoCc(mayId)
  await seedDemoEb(mayId)
  await seedDemoPr(mayId)
  await seedDemoLd(mayId)

  console.log('✓ Done. All 8 dashboards seeded with DEMO data for May 2026.')
  process.exit(0)
}

seed().catch(e => { console.error(e); process.exit(1) })

import { sql } from '@/lib/db'

export async function seedDemoHrms(mayId: number) {
  const departments = [
    { department: 'Technology',    active_count: 300, joiners: 12, leavers: 3 },
    { department: 'Sales & BD',    active_count: 100, joiners: 5,  leavers: 2 },
    { department: 'Product',       active_count: 60,  joiners: 3,  leavers: 1 },
    { department: 'Operations/HR', active_count: 40,  joiners: 2,  leavers: 0 },
    { department: 'Finance/Legal', active_count: 20,  joiners: 1,  leavers: 1 },
  ]
  for (const d of departments) {
    await sql`INSERT INTO hrms_headcount (month_id, department, active_count, joiners, leavers)
               VALUES (${mayId}, ${d.department}, ${d.active_count}, ${d.joiners}, ${d.leavers})
               ON CONFLICT (month_id, department) DO NOTHING`
  }

  const offices = [
    { office_location: 'HQ Campus',    total_desks: 400, occupied_desks: 350 },
    { office_location: 'Branch Office', total_desks: 120, occupied_desks: 90  },
  ]
  for (const o of offices) {
    await sql`INSERT INTO hrms_occupancy (month_id, office_location, total_desks, occupied_desks)
               VALUES (${mayId}, ${o.office_location}, ${o.total_desks}, ${o.occupied_desks})
               ON CONFLICT (month_id, office_location) DO NOTHING`
  }
}

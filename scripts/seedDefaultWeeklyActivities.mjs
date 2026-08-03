import { createClient } from '@sanity/client'
import { existsSync, readFileSync } from 'node:fs'

if (existsSync('.env.local')) {
  for (const line of readFileSync('.env.local', 'utf8').split(/\r?\n/)) {
    const match = line.match(/^([^#=]+)=(.*)$/)
    if (match) {
      process.env[match[1].trim()] ||= match[2].trim()
    }
  }
}

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
})

const defaults = [
  {
    _id: 'weeklyActivity-sunday-worship',
    _type: 'weeklyActivity',
    day: 'Sunday',
    activityName: 'Sunday Worship Service',
    time: '9:00 AM',
  },
  {
    _id: 'weeklyActivity-wednesday-covenant-thanksgiving',
    _type: 'weeklyActivity',
    day: 'Wednesday',
    activityName: 'Covenant Thanksgiving Service',
    time: '9:00 AM',
    frequency: '1st Wednesday',
  },
]

for (const activity of defaults) {
  const existing = await client.fetch(
    `*[_type == "weeklyActivity" && day == $day && activityName == $activityName][0]._id`,
    activity,
  )

  if (!existing) {
    await client.createIfNotExists(activity)
    console.log(`created ${activity.day}: ${activity.activityName}`)
  }
}

console.log('default weekly activity seed complete')

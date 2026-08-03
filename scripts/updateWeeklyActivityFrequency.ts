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
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  token: process.env.SANITY_API_TOKEN!,
  useCdn: false,
})

async function updateWeeklyActivityFrequency() {
  const docs = await client.fetch<
    {
      _id: string
      day?: string
      activityName?: string
      frequency?: string
    }[]
  >(`*[_type == "weeklyActivity"]{_id, day, activityName, frequency}`)

  for (const doc of docs) {
    let frequency = doc.frequency

    if (!frequency && /Holy Communion/i.test(doc.activityName || '')) {
      frequency = '1st Sunday'
    }

    if (!frequency && /Covenant Thanksgiving/i.test(doc.activityName || '')) {
      frequency = '1st Wednesday'
    }

    if (frequency && frequency !== doc.frequency) {
      await client.patch(doc._id).set({ frequency }).commit()
      console.log(`updated ${doc.day}: ${doc.activityName} (${frequency})`)
    }
  }

  console.log('weekly activity frequency patch complete')
}

updateWeeklyActivityFrequency().catch((error) => {
  console.error(error)
  process.exit(1)
})

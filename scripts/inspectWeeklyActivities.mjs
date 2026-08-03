import { existsSync, readFileSync } from 'node:fs'

if (existsSync('.env.local')) {
  for (const line of readFileSync('.env.local', 'utf8').split(/\r?\n/)) {
    const match = line.match(/^([^#=]+)=(.*)$/)
    if (match) {
      process.env[match[1].trim()] ||= match[2].trim()
    }
  }
}

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const query = '*[_type == "weeklyActivity"] | order(day asc){day, activityName, time, frequency}'
const url = `https://${projectId}.api.sanity.io/v2024-01-01/data/query/${dataset}?query=${encodeURIComponent(query)}`

const response = await fetch(url)
if (!response.ok) {
  throw new Error(`Sanity query failed: ${response.status} ${response.statusText}`)
}

const { result: activities } = await response.json()
const dayOrderMap = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
}

const grouped = {}
for (const activity of activities) {
  grouped[activity.day] ||= []
  grouped[activity.day].push(activity)
}

const sorted = Object.keys(grouped)
  .sort((a, b) => (dayOrderMap[a] ?? 99) - (dayOrderMap[b] ?? 99))
  .map((day) => ({
    day,
    services: grouped[day].map((service) =>
      `${service.activityName}${service.frequency ? ` (${service.frequency})` : ''}`,
    ),
  }))

console.log(JSON.stringify(sorted, null, 2))

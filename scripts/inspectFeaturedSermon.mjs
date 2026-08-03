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
const query = `{
  "featured": *[_type == "sermon" && featured == true] | order(date desc)[0]{
    title,
    preacher,
    date,
    youtubeUrl,
    featured
  },
  "latest": *[_type == "sermon"] | order(date desc)[0]{
    title,
    preacher,
    date,
    youtubeUrl,
    featured
  }
}`
const url = `https://${projectId}.api.sanity.io/v2024-01-01/data/query/${dataset}?query=${encodeURIComponent(query)}`
const response = await fetch(url)
if (!response.ok) {
  throw new Error(`Sanity query failed: ${response.status} ${response.statusText}`)
}

const { result } = await response.json()
console.log(JSON.stringify(result, null, 2))

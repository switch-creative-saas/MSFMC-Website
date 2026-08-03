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
  dataset: 'production',
  apiVersion: '2024-01-01',
  token: process.env.SANITY_API_TOKEN!,
  useCdn: false,
})

async function seed() {
  await client.createIfNotExists({
    _id: 'heroSlider',
    _type: 'heroSlider',
    title: 'Homepage Hero Slider',
    slides: [],
  })

  await client.createIfNotExists({
    _id: 'aboutPage',
    _type: 'aboutPage',
    title: 'About Page Content',
  })

  const fellowships = ['youth', 'men', 'women', 'children', 'choir']
  for (const fellowship of fellowships) {
    await client.createIfNotExists({
      _id: `ministryPage-${fellowship}`,
      _type: 'ministryPage',
      fellowship,
    })
  }

  console.log('Sanity seed complete')
}

seed().catch((error) => {
  console.error(error)
  process.exit(1)
})

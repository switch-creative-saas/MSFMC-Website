import { createClient } from 'next-sanity'

const rawProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const rawDataset = process.env.NEXT_PUBLIC_SANITY_DATASET

export const hasSanityConfig =
  Boolean(rawProjectId && rawDataset) && rawProjectId !== 'your_project_id_here' && rawDataset !== 'your_dataset_here'

export const client = createClient({
  projectId: rawProjectId?.replace(/_/g, '-') || 'your-project-id-here',
  dataset: rawDataset || 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
})

export async function sanityFetch<T>(
  query: string,
  fallback: T,
  params: Record<string, unknown> = {},
  options?: Record<string, unknown>,
): Promise<T> {
  if (!hasSanityConfig) {
    return fallback
  }

  try {
    return await client.fetch<T>(query, params, (options ?? { next: { revalidate: 60 } }) as never)
  } catch (error) {
    console.warn('Sanity fetch failed, using fallback content:', error)
    return fallback
  }
}

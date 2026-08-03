import { sanityFetch } from './client'

export type MinistryPageData = {
  fellowship?: string
  mainImage?: { asset?: { url?: string } }
  bannerImage?: { asset?: { url?: string } }
  description?: string
  meetingDay?: string
  meetingTime?: string
  leader?: string
  leaderImage?: { asset?: { url?: string } }
  galleryImages?: { caption?: string; asset?: { url?: string } }[]
}

export function getMinistryPage(fellowship: string) {
  return sanityFetch<MinistryPageData | null>(
    `*[_type == "ministryPage" && fellowship == $fellowship][0] {
      fellowship,
      description,
      meetingDay,
      meetingTime,
      leader,
      mainImage { asset->{ url } },
      bannerImage { asset->{ url } },
      leaderImage { asset->{ url } },
      galleryImages[] { caption, asset->{ url } }
    }`,
    null,
    { fellowship },
  )
}

import type { Metadata } from "next"
import HomeContent, {
  type HomeHeroSlider,
  type HomeSermon,
  type HomeTestimony,
  type HomeWeeklyActivity,
} from "@/components/HomeContent"
import { sanityFetch } from "@/sanity/lib/client"

export const metadata: Metadata = {
  title: "MSFMC - Mountain of Solution Faith and Miracle Centre | Church in Abuja Nigeria",
  description:
    "MSFMC - Leading Church in Abuja, Nigeria. Join our Church of Christ community for Sunday services, Monday Double Anointing online program with Prophets Adenuga Twins. Experience our faith and miracle centre worship at the best Christian worship centre in Abuja.",
  keywords: [
    "MSFMC",
    "Mountain of Solution",
    "Church in Abuja",
    "Church in Nigeria",
    "Abuja Church",
    "Church of Christ",
    "Place of Worship",
    "Monday Double Anointing online program",
    "Prophets Adenuga Twins",
    "faith and miracle centre",
    "christian worship centre",
    "prayer",
    "services",
  ],
  openGraph: {
    title: "MSFMC - Mountain of Solution Faith and Miracle Centre | Church in Abuja Nigeria",
    description:
      "Leading Church in Abuja, Nigeria. Join our Church of Christ community for transformative worship experiences.",
    type: "website",
    url: "https://mountainofsolution.org",
  },
  alternates: {
    canonical: "https://mountainofsolution.org",
  },
}

export default async function HomePage() {
  const [weeklyActivities, testimonies, featuredSermon, latestSermon, heroSlider] = await Promise.all([
    sanityFetch<HomeWeeklyActivity[]>(`*[_type == "weeklyActivity"] | order(day asc)`, []),
    sanityFetch<HomeTestimony[]>(`*[_type == "testimony" && approved == true] | order(date desc)[0...3]`, []),
    sanityFetch<HomeSermon | null>(
      `*[_type == "sermon" && featured == true] | order(date desc)[0]{
        title,
        preacher,
        date,
        youtubeUrl,
        description,
        thumbnail
      }`,
      null,
      {},
      { next: { revalidate: 60 } },
    ),
    sanityFetch<HomeSermon | null>(
      `*[_type == "sermon"] | order(date desc)[0]{
        title,
        preacher,
        date,
        youtubeUrl,
        description,
        thumbnail
      }`,
      null,
      {},
      { next: { revalidate: 60 } },
    ),
    sanityFetch<HomeHeroSlider | null>(
      `*[_type == "heroSlider" && _id == "heroSlider"][0] {
        slides[] {
          heading,
          subheading,
          buttonText,
          buttonLink,
          image { asset->{ url } }
        }
      }`,
      null,
    ),
  ])

  return (
    <HomeContent
      weeklyActivities={weeklyActivities}
      testimonies={testimonies}
      featuredSermon={featuredSermon || latestSermon}
      heroSlider={heroSlider}
    />
  )
}

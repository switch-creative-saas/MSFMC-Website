import type { Metadata } from "next"
import { sanityFetch } from "@/sanity/lib/client"
import SermonsList, { type SermonItem } from "./SermonsList"

export const metadata: Metadata = {
  title: "Sermons by Prophets Adenuga Twins | MSFMC Church in Abuja",
  description:
    "Listen to powerful sermons and messages from Prophets Adenuga Twins at MSFMC - Mountain of Solution Faith and Miracle Centre. Download or stream online sermons from our Church in Abuja, including Monday Double Anointing online program messages.",
  keywords: [
    "Sermons",
    "Prophets Adenuga Twins",
    "MSFMC",
    "Church in Abuja",
    "Church messages",
    "Christian sermons",
    "Monday Double Anointing online program",
    "Mountain of Solution sermons",
    "Church of Christ messages",
    "Nigerian church sermons",
    "Abuja church sermons",
  ],
  openGraph: {
    title: "Sermons by Prophets Adenuga Twins | MSFMC Church in Abuja",
    description: "Listen to powerful sermons and messages from Prophets Adenuga Twins at our Church in Abuja",
    type: "website",
  },
  alternates: {
    canonical: "https://mountainofsolution.org/sermons",
  },
}

// Default sermons if none are returned from Supabase
const defaultSermons = [
  {
    _id: "default-1",
    title: "Victory at Last!",
    preacher: "Prophets Adenuga Twins",
    date: "2024-12-10",
    category: "Sunday Service",
    description:
      "In this uplifting sermon from our Church in Abuja, explore the biblical principles of overcoming adversity and achieving victory in your life. Learn how to persevere through challenges, trust in God's promises, and emerge triumphant in the end.",
    youtubeUrl: "https://audiomack.com/msfmc-the-word/song/7-wednesdays-revival-service?share-user-id=39442946",
  },
  {
    _id: "default-2",
    title: "Divine Alternative",
    preacher: "Prophets Adenuga Twins",
    date: "2024-11-26",
    category: "Wednesday Bible Study",
    description:
      "This sermon from MSFMC presents a powerful message of hope and transformation. Explore how God offers a divine alternative to the world's ways, providing a better path for living, loving, and serving. Discover how to embrace this alternative and experience the abundant life God has for you.",
    youtubeUrl:
      "https://audiomack.com/msfmc-the-word/song/prophet-adenuga-twin-divine-alternative?share-user-id=39442946",
  },
  {
    _id: "default-3",
    title: "Destroying the yoke of Foundation",
    preacher: "Prophets Adenuga Twins",
    date: "2024-11-12",
    category: "Friday Prayer",
    description:
      "This sermon from our Church of Christ community focuses on breaking free from the shackles of foundational strongholds that hinder spiritual growth and progress. Discover how to identify and destroy the yokes that hold you back, and experience the liberating power of God.",
    youtubeUrl:
      "https://audiomack.com/msfmc-the-word/song/seven-wednesdays-revival-service-topic-destroying-the-yoke-of-foundation?share-user-id=39442946",
  },
]

const sermonStructuredData = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "MSFMC Church Sermons",
  description: "Sermons from MSFMC - Mountain of Solution Faith and Miracle Centre, Church in Abuja",
  itemListElement: defaultSermons.map((sermon, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "AudioObject",
      name: sermon.title,
      description: sermon.description,
      creator: {
        "@type": "Person",
        name: sermon.preacher,
      },
      datePublished: sermon.date,
      contentUrl: sermon.youtubeUrl,
    },
  })),
}

export default async function Sermons() {
  const sermons = await sanityFetch<SermonItem[]>(
    `*[_type == "sermon"] | order(date desc) {
      _id,
      title,
      preacher,
      date,
      category,
      youtubeUrl,
      description,
      thumbnail { asset->{ url } }
    }`,
    defaultSermons,
  )

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(sermonStructuredData) }} />

      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Sermons by Prophets Adenuga Twins | MSFMC</h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Listen to powerful sermons and messages from <strong>Prophets Adenuga Twins</strong> at{" "}
          <strong>MSFMC - Mountain of Solution Faith and Miracle Centre</strong>, your leading{" "}
          <strong>Church in Abuja</strong>. Experience transformative messages from our{" "}
          <strong>Monday Double Anointing online program</strong>
          and weekly services at our <strong>Christian worship centre</strong>.
        </p>
      </header>

      <SermonsList sermons={sermons} />

      {/* SEO and Backlinks Section */}
      <section className="mt-16 bg-gray-50 rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-6 text-center">More Christian Resources and Sermons</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-4 bg-white rounded border">
            <h3 className="font-semibold mb-2">Christian Sermons Online</h3>
            <a
              href="https://www.sermoncentral.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline text-sm"
            >
              Explore More Sermons
            </a>
          </div>
          <div className="p-4 bg-white rounded border">
            <h3 className="font-semibold mb-2">Nigerian Church Messages</h3>
            <a
              href="https://www.nigerianchurchsermons.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline text-sm"
            >
              Nigerian Church Sermons
            </a>
          </div>
          <div className="p-4 bg-white rounded border">
            <h3 className="font-semibold mb-2">Bible Study Resources</h3>
            <a
              href="https://www.biblestudytools.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline text-sm"
            >
              Bible Study Tools
            </a>
          </div>
          <div className="p-4 bg-white rounded border">
            <h3 className="font-semibold mb-2">Christian Audio Messages</h3>
            <a
              href="https://www.christianaudio.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline text-sm"
            >
              Christian Audio Library
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

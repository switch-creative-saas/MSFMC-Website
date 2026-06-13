import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Breadcrumb from "@/app/components/Breadcrumb"
import { sanityFetch } from "@/sanity/lib/client"

type GalleryAlbum = {
  _id: string
  fellowshipName?: string
  albumTitle: string
  date?: string
  photos?: { caption?: string; asset?: { url?: string } }[]
}

export default async function GalleryPage() {
  const defaultGalleries = [
    {
      id: "7th-anniversary",
      title: "7th Anniversary Celebration",
      description: "Highlights from our 7th Anniversary Celebration Service",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7th%20anniversary.jpg-jXDpKcoZDc5XdoD578d8HApC8Q5Qiw.jpeg",
      date: "March 29, 2025",
    },
    // Add more galleries here as they become available
  ]
  const sanityGalleries = await sanityFetch<GalleryAlbum[]>(
    `*[_type == "gallery"] | order(date desc) {
      _id,
      fellowshipName,
      albumTitle,
      date,
      photos[] { caption, asset->{ url } }
    }`,
    [],
  )
  const galleries = sanityGalleries.length
    ? sanityGalleries.map((gallery) => ({
        id: gallery._id,
        title: gallery.albumTitle,
        description: gallery.fellowshipName || "Church gallery album",
        image: gallery.photos?.[0]?.asset?.url || "/placeholder.jpg",
        date: gallery.date ? new Date(gallery.date).toLocaleDateString() : "",
      }))
    : defaultGalleries

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-12">
      <Breadcrumb items={[{ label: "Gallery", href: "/gallery" }]} />

      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Church Gallery</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Browse through our collection of photos from various church events and celebrations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {galleries.map((gallery) => (
          <Link key={gallery.id} href={gallery.id === "7th-anniversary" ? "/gallery/7th-anniversary" : "/gallery"}>
            <Card className="overflow-hidden h-full transition-transform hover:scale-105">
              <div className="relative h-48">
                <Image src={gallery.image || "/placeholder.svg"} alt={gallery.title} fill className="object-cover" />
              </div>
              <CardHeader>
                <CardTitle>{gallery.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-2">{gallery.description}</p>
                <p className="text-sm text-muted-foreground">{gallery.date}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}

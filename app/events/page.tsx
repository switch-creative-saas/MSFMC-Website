import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { sanityFetch } from "@/sanity/lib/client"

type EventItem = {
  _id: string
  title: string
  date?: string
  time?: string
  description?: string
  location?: string
  image?: { asset?: { url?: string } }
}

export default async function EventsPage() {
  const events = await sanityFetch<EventItem[]>(
    `*[_type == "event"] | order(date asc) {
      _id,
      title,
      date,
      time,
      description,
      location,
      image { asset->{ url } }
    }`,
    [],
  )

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
      <h1 className="text-4xl font-bold mb-8 text-center">Church Events</h1>

      {events.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <Card key={event._id} className="overflow-hidden">
              {event.image?.asset?.url && (
                <div className="relative h-56">
                  <Image src={event.image.asset.url} alt={event.title} fill className="object-cover" />
                </div>
              )}
              <CardHeader>
                <CardTitle>{event.title}</CardTitle>
                <CardDescription>
                  {[event.date ? new Date(event.date).toLocaleDateString() : null, event.time, event.location]
                    .filter(Boolean)
                    .join(" | ")}
                </CardDescription>
              </CardHeader>
              {event.description && (
                <CardContent>
                  <p className="text-sm text-gray-700">{event.description}</p>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      )}

      {/* 7th Anniversary Banner */}
      <div className="my-8 bg-gradient-to-r from-red-50 to-red-100 rounded-xl overflow-hidden shadow-lg">
        <div className="relative h-64 md:h-96">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7th%20anniversary.jpg-jXDpKcoZDc5XdoD578d8HApC8Q5Qiw.jpeg"
            alt="7th Church Anniversary Celebration"
            fill
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
            <div className="p-6 text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-2">7th Anniversary Celebration</h2>
              <p className="text-lg opacity-90">Celebrating God's faithfulness and grace</p>
            </div>
          </div>
        </div>
        <div className="p-6 flex justify-center">
          <Button asChild size="lg" className="bg-red-600 hover:bg-red-700">
            <Link href="/gallery/7th-anniversary">View Gallery</Link>
          </Button>
        </div>
      </div>

      {/* Regular Service Times */}
      <Card className="mt-12">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Regular Service Times</CardTitle>
          <CardDescription className="text-center">Join us for our weekly services</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4 border rounded-lg">
              <h3 className="font-bold text-lg mb-2">Sunday Service</h3>
              <p>9:00 AM - 12:00 PM</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <h3 className="font-bold text-lg mb-2">Wednesday Service</h3>
              <p>9:00 AM - 12:00 PM</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <h3 className="font-bold text-lg mb-2">Friday Service</h3>
              <p>9:00 AM - 12:00 PM</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

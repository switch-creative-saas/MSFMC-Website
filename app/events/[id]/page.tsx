import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CalendarDays, Clock, MapPin } from "lucide-react"
import { getEventById } from "@/lib/supabase"
import { notFound } from "next/navigation"

export default async function EventPage({ params }: { params: { id: string } }) {
  try {
    const event = await getEventById(Number.parseInt(params.id))

    // If no event is found, redirect to the events page
    if (!event) {
      return notFound()
    }

    const formatDate = (dateString: string) => {
      return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    }

    return (
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl text-primary">{event.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <Image
                  src={event.image_url || "/placeholder.svg?height=400&width=600"}
                  alt={event.title}
                  width={600}
                  height={400}
                  className="rounded-lg object-cover w-full h-64"
                />
              </div>
              <div className="space-y-4">
                <div className="flex items-center">
                  <CalendarDays className="mr-2 text-primary" />
                  <span>{formatDate(event.date)}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="mr-2 text-primary" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="mr-2 text-primary" />
                  <span>{event.location}</span>
                </div>
                <div className="mt-4">
                  <div dangerouslySetInnerHTML={{ __html: event.content }} />
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-center">
              <Button size="lg">Register for this Event</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  } catch (error) {
    notFound()
  }
}

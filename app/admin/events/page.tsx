"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Edit, Trash2, Calendar, Star, StarOff } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/components/ui/use-toast"
import { supabase, getEvents } from "@/lib/supabase"
import type { Event } from "@/lib/supabase-types"

export default function EventsAdmin() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    async function loadEvents() {
      try {
        const eventsData = await getEvents()
        setEvents(eventsData)
      } catch (error) {
        console.error("Error loading events:", error)
        toast({
          title: "Error",
          description: "Failed to load events. Please try again.",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    loadEvents()
  }, [toast])

  const toggleFeatured = async (event: Event) => {
    try {
      const { error } = await supabase.from("events").update({ is_featured: !event.is_featured }).eq("id", event.id)

      if (error) throw error

      // Update local state
      setEvents(events.map((e) => (e.id === event.id ? { ...e, is_featured: !e.is_featured } : e)))

      toast({
        title: "Success",
        description: `Event ${event.is_featured ? "unfeatured" : "featured"} successfully.`,
      })
    } catch (error) {
      console.error("Error toggling featured status:", error)
      toast({
        title: "Error",
        description: "Failed to update event. Please try again.",
        variant: "destructive",
      })
    }
  }

  const deleteEvent = async (id: number) => {
    if (!confirm("Are you sure you want to delete this event?")) return

    try {
      const { error } = await supabase.from("events").delete().eq("id", id)

      if (error) throw error

      // Update local state
      setEvents(events.filter((e) => e.id !== id))

      toast({
        title: "Success",
        description: "Event deleted successfully.",
      })
    } catch (error) {
      console.error("Error deleting event:", error)
      toast({
        title: "Error",
        description: "Failed to delete event. Please try again.",
        variant: "destructive",
      })
    }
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
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Manage Events</h1>
        <Button asChild>
          <Link href="/admin/events/new">
            <Plus className="mr-2 h-4 w-4" /> Add New Event
          </Link>
        </Button>
      </div>

      <Tabs defaultValue="upcoming">
        <TabsList className="mb-6">
          <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
          <TabsTrigger value="past">Past Events</TabsTrigger>
          <TabsTrigger value="featured">Featured Events</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming">
          <div className="grid gap-4">
            {loading ? (
              <p>Loading events...</p>
            ) : events.filter((e) => new Date(e.date) >= new Date()).length === 0 ? (
              <p>No upcoming events found.</p>
            ) : (
              events
                .filter((e) => new Date(e.date) >= new Date())
                .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                .map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onToggleFeatured={() => toggleFeatured(event)}
                    onDelete={() => deleteEvent(event.id)}
                    formatDate={formatDate}
                  />
                ))
            )}
          </div>
        </TabsContent>

        <TabsContent value="past">
          <div className="grid gap-4">
            {loading ? (
              <p>Loading events...</p>
            ) : events.filter((e) => new Date(e.date) < new Date()).length === 0 ? (
              <p>No past events found.</p>
            ) : (
              events
                .filter((e) => new Date(e.date) < new Date())
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                .map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onToggleFeatured={() => toggleFeatured(event)}
                    onDelete={() => deleteEvent(event.id)}
                    formatDate={formatDate}
                  />
                ))
            )}
          </div>
        </TabsContent>

        <TabsContent value="featured">
          <div className="grid gap-4">
            {loading ? (
              <p>Loading events...</p>
            ) : events.filter((e) => e.is_featured).length === 0 ? (
              <p>No featured events found.</p>
            ) : (
              events
                .filter((e) => e.is_featured)
                .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                .map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onToggleFeatured={() => toggleFeatured(event)}
                    onDelete={() => deleteEvent(event.id)}
                    formatDate={formatDate}
                  />
                ))
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function EventCard({
  event,
  onToggleFeatured,
  onDelete,
  formatDate,
}: {
  event: Event
  onToggleFeatured: () => void
  onDelete: () => void
  formatDate: (date: string) => string
}) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex justify-between items-center">
          <div className="flex items-center">
            <Calendar className="mr-2 h-5 w-5 text-primary" />
            {event.title}
            {event.is_featured && (
              <span className="ml-2 px-2 py-0.5 bg-yellow-100 text-yellow-800 text-xs rounded-full">Featured</span>
            )}
          </div>
          <div className="text-sm font-normal text-muted-foreground">{formatDate(event.date)}</div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-muted-foreground">{event.description}</p>
        <div className="flex justify-end space-x-2">
          <Button variant="outline" size="sm" onClick={onToggleFeatured}>
            {event.is_featured ? (
              <>
                <StarOff className="mr-2 h-4 w-4" />
                Unfeature
              </>
            ) : (
              <>
                <Star className="mr-2 h-4 w-4" />
                Feature
              </>
            )}
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link href={`/admin/events/edit/${event.id}`}>
              <Edit className="mr-2 h-4 w-4" />
              Edit
            </Link>
          </Button>
          <Button variant="destructive" size="sm" onClick={onDelete}>
            <Trash2 className="mr-2 h-4 w-4" />
            Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { CalendarDays, Mic, Bell, Users, ChevronRight } from "lucide-react"
import { supabase } from "@/lib/supabase"
import type { Event, Sermon, Announcement } from "@/lib/supabase-types"
import { format } from "date-fns"

interface DashboardStats {
  totalEvents: number
  upcomingEvents: number
  totalSermons: number
  totalAnnouncements: number
  activeAnnouncements: number
}

export default function AdminDashboard() {
  // In a real implementation, you would check for authentication here
  // and redirect if the user is not authenticated
  // For now, we'll just show the dashboard
  const [stats, setStats] = useState<DashboardStats>({
    totalEvents: 0,
    upcomingEvents: 0,
    totalSermons: 0,
    totalAnnouncements: 0,
    activeAnnouncements: 0,
  })
  const [recentEvents, setRecentEvents] = useState<Event[]>([])
  const [recentSermons, setRecentSermons] = useState<Sermon[]>([])
  const [recentAnnouncements, setRecentAnnouncements] = useState<Announcement[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        setLoading(true)

        // Fetch events
        const { data: events } = await supabase.from("events").select("*").order("date", { ascending: true })

        const allEvents = (events as Event[]) || []
        const upcoming = allEvents.filter((e) => new Date(e.date) >= new Date())

        // Fetch sermons
        const { data: sermons } = await supabase
          .from("sermons")
          .select("*")
          .order("date", { ascending: false })
          .limit(5)

        // Fetch announcements
        const { data: announcements } = await supabase
          .from("announcements")
          .select("*")
          .order("created_at", { ascending: false })

        const allAnnouncements = (announcements as Announcement[]) || []
        const active = allAnnouncements.filter((a) => a.is_active && new Date(a.expires_at) > new Date())

        // Update stats
        setStats({
          totalEvents: allEvents.length,
          upcomingEvents: upcoming.length,
          totalSermons: ((sermons as Sermon[]) || []).length,
          totalAnnouncements: allAnnouncements.length,
          activeAnnouncements: active.length,
        })

        // Set recent items
        setRecentEvents(upcoming.slice(0, 5))
        setRecentSermons((sermons as Sermon[]) || [])
        setRecentAnnouncements(active.slice(0, 5))
      } catch (error) {
        console.error("Error fetching dashboard data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  const formatDate = (dateString: string) => {
    return format(new Date(dateString), "MMM d, yyyy")
  }

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
      <h1 className="text-4xl font-bold mb-2 text-center">Admin Dashboard</h1>
      <p className="text-center text-muted-foreground mb-8">Manage your church website content</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link href="/admin/events">
          <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center">
                  <CalendarDays className="mr-2 h-5 w-5 text-primary" />
                  Events
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </CardTitle>
              <CardDescription>Manage upcoming events and celebrations</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Add, edit, or remove church events. Set featured events for the homepage.</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/sermons">
          <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center">
                  <Mic className="mr-2 h-5 w-5 text-primary" />
                  Sermons
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </CardTitle>
              <CardDescription>Manage sermon recordings and resources</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Upload and organize sermon recordings with links to AudioMack and Google Drive.</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/announcements">
          <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center">
                  <Bell className="mr-2 h-5 w-5 text-primary" />
                  Announcements
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </CardTitle>
              <CardDescription>Manage church announcements</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Create time-sensitive announcements to display on your website.</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/team">
          <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center">
                  <Users className="mr-2 h-5 w-5 text-primary" />
                  Team Members
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </CardTitle>
              <CardDescription>Manage church leadership and team</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Add or update information about pastors, ministers, and other church leaders.</p>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  )
}

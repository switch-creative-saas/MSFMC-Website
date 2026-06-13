"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Edit, Trash2, Bell, CheckCircle, XCircle } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/components/ui/use-toast"
import { supabase } from "@/lib/supabase"
import type { Announcement } from "@/lib/supabase-types"
import { format } from "date-fns"

export default function AnnouncementsAdmin() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    async function loadAnnouncements() {
      try {
        const { data, error } = await supabase
          .from("announcements")
          .select("*")
          .order("created_at", { ascending: false })

        if (error) throw error
        setAnnouncements(data as Announcement[])
      } catch (error) {
        console.error("Error loading announcements:", error)
        toast({
          title: "Error",
          description: "Failed to load announcements. Please try again.",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    loadAnnouncements()
  }, [toast])

  const toggleActive = async (announcement: Announcement) => {
    try {
      const { error } = await supabase
        .from("announcements")
        .update({ is_active: !announcement.is_active })
        .eq("id", announcement.id)

      if (error) throw error

      // Update local state
      setAnnouncements(announcements.map((a) => (a.id === announcement.id ? { ...a, is_active: !a.is_active } : a)))

      toast({
        title: "Success",
        description: `Announcement ${announcement.is_active ? "deactivated" : "activated"} successfully.`,
      })
    } catch (error) {
      console.error("Error toggling announcement status:", error)
      toast({
        title: "Error",
        description: "Failed to update announcement. Please try again.",
        variant: "destructive",
      })
    }
  }

  const deleteAnnouncement = async (id: number) => {
    if (!confirm("Are you sure you want to delete this announcement?")) return

    try {
      const { error } = await supabase.from("announcements").delete().eq("id", id)

      if (error) throw error

      // Update local state
      setAnnouncements(announcements.filter((a) => a.id !== id))

      toast({
        title: "Success",
        description: "Announcement deleted successfully.",
      })
    } catch (error) {
      console.error("Error deleting announcement:", error)
      toast({
        title: "Error",
        description: "Failed to delete announcement. Please try again.",
        variant: "destructive",
      })
    }
  }

  const formatDateTime = (dateString: string) => {
    return format(new Date(dateString), "PPP 'at' p")
  }

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Manage Announcements</h1>
        <Button asChild>
          <Link href="/admin/announcements/new">
            <Plus className="mr-2 h-4 w-4" /> Add New Announcement
          </Link>
        </Button>
      </div>

      <div className="grid gap-4">
        {loading ? (
          <p>Loading announcements...</p>
        ) : announcements.length === 0 ? (
          <p>No announcements found. Add your first announcement using the button above.</p>
        ) : (
          announcements.map((announcement) => (
            <Card key={announcement.id}>
              <CardHeader className="pb-2">
                <CardTitle className="flex justify-between items-center">
                  <div className="flex items-center">
                    <Bell className="mr-2 h-5 w-5 text-primary" />
                    {announcement.title}
                    {announcement.is_active ? (
                      <span className="ml-2 px-2 py-0.5 bg-green-100 text-green-800 text-xs rounded-full">Active</span>
                    ) : (
                      <span className="ml-2 px-2 py-0.5 bg-gray-100 text-gray-800 text-xs rounded-full">Inactive</span>
                    )}
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-2">{announcement.content}</p>
                <p className="text-sm text-muted-foreground mb-4">Expires: {formatDateTime(announcement.expires_at)}</p>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" size="sm" onClick={() => toggleActive(announcement)}>
                    {announcement.is_active ? (
                      <>
                        <XCircle className="mr-2 h-4 w-4" />
                        Deactivate
                      </>
                    ) : (
                      <>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Activate
                      </>
                    )}
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/admin/announcements/edit/${announcement.id}`}>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </Link>
                  </Button>
                  <Button variant="destructive" size="sm" onClick={() => deleteAnnouncement(announcement.id)}>
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}

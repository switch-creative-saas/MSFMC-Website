"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Edit, Trash2, Mic } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/components/ui/use-toast"
import { supabase, getSermons } from "@/lib/supabase"
import type { Sermon } from "@/lib/supabase-types"

export default function SermonsAdmin() {
  const [sermons, setSermons] = useState<Sermon[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    async function loadSermons() {
      try {
        const sermonsData = await getSermons()
        setSermons(sermonsData)
      } catch (error) {
        console.error("Error loading sermons:", error)
        toast({
          title: "Error",
          description: "Failed to load sermons. Please try again.",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    loadSermons()
  }, [toast])

  const deleteSermon = async (id: number) => {
    if (!confirm("Are you sure you want to delete this sermon?")) return

    try {
      const { error } = await supabase.from("sermons").delete().eq("id", id)

      if (error) throw error

      // Update local state
      setSermons(sermons.filter((s) => s.id !== id))

      toast({
        title: "Success",
        description: "Sermon deleted successfully.",
      })
    } catch (error) {
      console.error("Error deleting sermon:", error)
      toast({
        title: "Error",
        description: "Failed to delete sermon. Please try again.",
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
        <h1 className="text-4xl font-bold">Manage Sermons</h1>
        <Button asChild>
          <Link href="/admin/sermons/new">
            <Plus className="mr-2 h-4 w-4" /> Add New Sermon
          </Link>
        </Button>
      </div>

      <div className="grid gap-4">
        {loading ? (
          <p>Loading sermons...</p>
        ) : sermons.length === 0 ? (
          <p>No sermons found. Add your first sermon using the button above.</p>
        ) : (
          sermons
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .map((sermon) => (
              <Card key={sermon.id}>
                <CardHeader className="pb-2">
                  <CardTitle className="flex justify-between items-center">
                    <div className="flex items-center">
                      <Mic className="mr-2 h-5 w-5 text-primary" />
                      {sermon.title}
                    </div>
                    <div className="text-sm font-normal text-muted-foreground">{formatDate(sermon.date)}</div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-2 text-muted-foreground">Speaker: {sermon.speaker}</p>
                  {sermon.description && <p className="mb-4 text-muted-foreground">{sermon.description}</p>}
                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/admin/sermons/edit/${sermon.id}`}>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </Link>
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => deleteSermon(sermon.id)}>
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

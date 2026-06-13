"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Edit, Trash2, Users } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/components/ui/use-toast"
import { supabase } from "@/lib/supabase"
import type { TeamMember } from "@/lib/supabase-types"
import Image from "next/image"

export default function TeamAdmin() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    async function loadTeamMembers() {
      try {
        const { data, error } = await supabase.from("team_members").select("*").order("name", { ascending: true })

        if (error) throw error
        setTeamMembers(data as TeamMember[])
      } catch (error) {
        console.error("Error loading team members:", error)
        toast({
          title: "Error",
          description: "Failed to load team members. Please try again.",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    loadTeamMembers()
  }, [toast])

  const deleteTeamMember = async (id: number) => {
    if (!confirm("Are you sure you want to delete this team member?")) return

    try {
      const { error } = await supabase.from("team_members").delete().eq("id", id)

      if (error) throw error

      // Update local state
      setTeamMembers(teamMembers.filter((m) => m.id !== id))

      toast({
        title: "Success",
        description: "Team member deleted successfully.",
      })
    } catch (error) {
      console.error("Error deleting team member:", error)
      toast({
        title: "Error",
        description: "Failed to delete team member. Please try again.",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Manage Team Members</h1>
        <Button asChild>
          <Link href="/admin/team/new">
            <Plus className="mr-2 h-4 w-4" /> Add New Team Member
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <p>Loading team members...</p>
        ) : teamMembers.length === 0 ? (
          <p>No team members found. Add your first team member using the button above.</p>
        ) : (
          teamMembers.map((member) => (
            <Card key={member.id} className="overflow-hidden">
              <div className="relative h-48">
                <Image
                  src={member.image_url || "/placeholder.svg?height=200&width=200"}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="flex justify-between items-center">
                  <div className="flex items-center">
                    <Users className="mr-2 h-5 w-5 text-primary" />
                    {member.name}
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm font-medium text-muted-foreground mb-2">{member.role}</p>
                {member.bio && <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{member.bio}</p>}
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/admin/team/edit/${member.id}`}>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </Link>
                  </Button>
                  <Button variant="destructive" size="sm" onClick={() => deleteTeamMember(member.id)}>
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

"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/components/ui/use-toast"
import { supabase } from "@/lib/supabase"
import type { TeamMember } from "@/lib/supabase-types"
import Image from "next/image"
import { ImageUpload } from "@/components/ImageUpload"

interface TeamMemberFormProps {
  teamMember?: TeamMember
  isEditing?: boolean
}

export default function TeamMemberForm({ teamMember, isEditing = false }: TeamMemberFormProps) {
  const router = useRouter()
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    name: teamMember?.name || "",
    role: teamMember?.role || "",
    bio: teamMember?.bio || "",
    image_url: teamMember?.image_url || "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageUpload = (url: string) => {
    setFormData((prev) => ({ ...prev, image_url: url }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      let result

      if (isEditing && teamMember) {
        // Update existing team member
        result = await supabase.from("team_members").update(formData).eq("id", teamMember.id)
      } else {
        // Create new team member
        result = await supabase.from("team_members").insert([formData])
      }

      if (result.error) throw result.error

      toast({
        title: "Success",
        description: isEditing ? "Team member updated successfully" : "Team member created successfully",
      })

      router.push("/admin/team")
      router.refresh()
    } catch (error) {
      console.error("Error saving team member:", error)
      toast({
        title: "Error",
        description: "Failed to save team member. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card>
      <form onSubmit={handleSubmit}>
        <CardHeader>
          <CardTitle>{isEditing ? "Edit Team Member" : "Add New Team Member"}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter team member's name"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="role">Role/Position</Label>
            <Input
              id="role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              placeholder="Enter role or position"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">Biography</Label>
            <Textarea
              id="bio"
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              placeholder="Enter a short biography"
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label>Profile Image</Label>
            <div className="flex flex-col space-y-4">
              {formData.image_url && (
                <div className="relative h-48 w-48 mx-auto">
                  <Image
                    src={formData.image_url || "/placeholder.svg"}
                    alt="Profile preview"
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
              )}
              <ImageUpload onUpload={handleImageUpload} />
              <p className="text-xs text-muted-foreground">Upload a profile image or enter an image URL below.</p>
              <Input
                id="image_url"
                name="image_url"
                value={formData.image_url}
                onChange={handleChange}
                placeholder="Or enter image URL directly"
              />
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button type="button" variant="outline" onClick={() => router.push("/admin/team")}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : isEditing ? "Update Team Member" : "Add Team Member"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}

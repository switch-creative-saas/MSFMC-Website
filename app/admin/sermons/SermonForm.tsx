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
import type { Sermon } from "@/lib/supabase-types"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

interface SermonFormProps {
  sermon?: Sermon
  isEditing?: boolean
}

export default function SermonForm({ sermon, isEditing = false }: SermonFormProps) {
  const router = useRouter()
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    title: sermon?.title || "",
    speaker: sermon?.speaker || "Prophets Adenuga Twins",
    date: sermon?.date ? new Date(sermon.date) : new Date(),
    audioMackLink: sermon?.audioMackLink || "",
    googleDriveLink: sermon?.googleDriveLink || "",
    description: sermon?.description || "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleDateChange = (date: Date | undefined) => {
    if (date) {
      setFormData((prev) => ({ ...prev, date }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const sermonData = {
        ...formData,
        date: formData.date.toISOString().split("T")[0],
      }

      let result

      if (isEditing && sermon) {
        // Update existing sermon
        result = await supabase.from("sermons").update(sermonData).eq("id", sermon.id)
      } else {
        // Create new sermon
        result = await supabase.from("sermons").insert([sermonData])
      }

      if (result.error) throw result.error

      toast({
        title: "Success",
        description: isEditing ? "Sermon updated successfully" : "Sermon created successfully",
      })

      router.push("/admin/sermons")
      router.refresh()
    } catch (error) {
      console.error("Error saving sermon:", error)
      toast({
        title: "Error",
        description: "Failed to save sermon. Please try again.",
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
          <CardTitle>{isEditing ? "Edit Sermon" : "Add New Sermon"}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Sermon Title</Label>
            <Input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter sermon title"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="speaker">Speaker</Label>
            <Input
              id="speaker"
              name="speaker"
              value={formData.speaker}
              onChange={handleChange}
              placeholder="Name of the speaker"
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Sermon Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !formData.date && "text-muted-foreground",
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {formData.date ? format(formData.date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar mode="single" selected={formData.date} onSelect={handleDateChange} initialFocus />
              </PopoverContent>
            </Popover>
          </div>

          <div className="space-y-2">
            <Label htmlFor="audioMackLink">AudioMack Link</Label>
            <Input
              id="audioMackLink"
              name="audioMackLink"
              value={formData.audioMackLink}
              onChange={handleChange}
              placeholder="Link to AudioMack"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="googleDriveLink">Google Drive Link</Label>
            <Input
              id="googleDriveLink"
              name="googleDriveLink"
              value={formData.googleDriveLink}
              onChange={handleChange}
              placeholder="Link to Google Drive for download"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Brief description of the sermon"
              rows={3}
            />
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button type="button" variant="outline" onClick={() => router.push("/admin/sermons")}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : isEditing ? "Update Sermon" : "Add Sermon"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}

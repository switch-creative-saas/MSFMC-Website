"use client"

import { useState } from "react"
import { Headphones, Download, Edit, Save, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { updateSermonLinks } from "@/app/actions/update-sermon-links"
import { useToast } from "@/components/ui/use-toast"

interface SermonLinkEditorProps {
  sermonId: number
  initialAudioMackLink: string | null
  initialGoogleDriveLink: string | null
  isAdmin: boolean
}

export default function SermonLinkEditor({
  sermonId,
  initialAudioMackLink,
  initialGoogleDriveLink,
  isAdmin,
}: SermonLinkEditorProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [audioMackLink, setAudioMackLink] = useState(initialAudioMackLink || "")
  const [googleDriveLink, setGoogleDriveLink] = useState(initialGoogleDriveLink || "")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSave = async () => {
    setIsSubmitting(true)
    try {
      // Convert empty strings to null
      const audioLink = audioMackLink.trim() === "" ? null : audioMackLink.trim()
      const googleLink = googleDriveLink.trim() === "" ? null : googleDriveLink.trim()

      const result = await updateSermonLinks(sermonId, audioLink, googleLink)

      if (result.success) {
        toast({
          title: "Success",
          description: result.message,
        })
        setIsEditing(false)
      } else {
        toast({
          title: "Error",
          description: result.message,
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCancel = () => {
    // Reset to initial values
    setAudioMackLink(initialAudioMackLink || "")
    setGoogleDriveLink(initialGoogleDriveLink || "")
    setIsEditing(false)
  }

  if (isEditing && isAdmin) {
    return (
      <div className="space-y-4 mt-4 p-4 border rounded-md bg-gray-50">
        <h3 className="font-medium">Edit Sermon Links</h3>

        <div className="space-y-2">
          <label htmlFor={`audiomack-${sermonId}`} className="block text-sm font-medium">
            AudioMack Link
          </label>
          <Input
            id={`audiomack-${sermonId}`}
            value={audioMackLink}
            onChange={(e) => setAudioMackLink(e.target.value)}
            placeholder="https://audiomack.com/..."
            className="w-full"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor={`gdrive-${sermonId}`} className="block text-sm font-medium">
            Google Drive Link
          </label>
          <Input
            id={`gdrive-${sermonId}`}
            value={googleDriveLink}
            onChange={(e) => setGoogleDriveLink(e.target.value)}
            placeholder="https://drive.google.com/..."
            className="w-full"
          />
        </div>

        <div className="flex space-x-2">
          <Button onClick={handleSave} disabled={isSubmitting} className="bg-red-600 hover:bg-red-700">
            {isSubmitting ? "Saving..." : "Save"} <Save className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="outline" onClick={handleCancel} disabled={isSubmitting}>
            Cancel <X className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col space-y-4">
      <div className="flex space-x-4">
        {initialAudioMackLink && (
          <a
            href={initialAudioMackLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center text-red-600 hover:underline"
          >
            <Headphones className="w-5 h-5 mr-2" />
            Listen on AudioMack
          </a>
        )}
        {initialGoogleDriveLink && (
          <a
            href={initialGoogleDriveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center text-red-600 hover:underline"
          >
            <Download className="w-5 h-5 mr-2" />
            Download from Google Drive
          </a>
        )}
        {isAdmin && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsEditing(true)}
            className="text-gray-500 hover:text-gray-700"
          >
            <Edit className="h-4 w-4 mr-1" /> Edit Links
          </Button>
        )}
      </div>
    </div>
  )
}

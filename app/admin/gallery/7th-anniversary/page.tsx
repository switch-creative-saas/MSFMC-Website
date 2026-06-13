"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Trash2, Save } from "lucide-react"
import { ImageUpload } from "@/components/ImageUpload"
import { useToast } from "@/components/ui/use-toast"

export default function GalleryAdminPage() {
  // Hardcoded initial images
  const [images, setImages] = useState([
    {
      id: 1,
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7th%20anniversary.jpg-jXDpKcoZDc5XdoD578d8HApC8Q5Qiw.jpeg",
      caption: "7th Anniversary Celebration Service",
    },
    {
      id: 2,
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/slide%201.jpg-E1mOUFPZ895QG1vxRxSMSWBzf4X7z0.jpeg",
      caption: "Worship Session",
    },
    {
      id: 3,
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/slide%202.jpg-NDRzAmCfFSynWM4lg2eFkdpPCEK7Q2.jpeg",
      caption: "Prophets Adenuga Twins Ministering",
    },
  ])

  const { toast } = useToast()

  const handleImageUpload = (url: string) => {
    const newImage = {
      id: Date.now(),
      url,
      caption: "",
    }
    setImages([...images, newImage])
    toast({
      title: "Success",
      description: "Image uploaded successfully",
    })
  }

  const handleCaptionChange = (id: number, caption: string) => {
    setImages(images.map((image) => (image.id === id ? { ...image, caption } : image)))
  }

  const handleDeleteImage = (id: number) => {
    if (confirm("Are you sure you want to delete this image?")) {
      setImages(images.filter((image) => image.id !== id))
      toast({
        title: "Success",
        description: "Image deleted successfully",
      })
    }
  }

  const handleSaveChanges = () => {
    // In a real implementation, you would save to a database
    // For now, just show a success message
    toast({
      title: "Success",
      description: "Gallery changes saved successfully",
    })
  }

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Manage 7th Anniversary Gallery</h1>
        <div className="flex gap-4">
          <Button asChild variant="outline">
            <Link href="/gallery/7th-anniversary">View Gallery</Link>
          </Button>
          <Button onClick={handleSaveChanges}>
            <Save className="mr-2 h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </div>

      {/* Upload new image */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <h2 className="text-xl font-semibold mb-4">Add New Image</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <ImageUpload onUpload={handleImageUpload} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-4">
                Upload images from the 7th Anniversary celebration. After uploading, you can add captions to each image.
                Changes are saved automatically.
              </p>
              <ul className="list-disc pl-6 text-sm text-muted-foreground">
                <li>Recommended image size: 1200x800 pixels or larger</li>
                <li>Maximum file size: 5MB</li>
                <li>Supported formats: JPEG, PNG</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Gallery management */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((image) => (
          <Card key={image.id} className="overflow-hidden">
            <div className="relative aspect-[4/3]">
              <Image
                src={image.url || "/placeholder.svg"}
                alt={image.caption || "Gallery image"}
                fill
                className="object-cover"
              />
            </div>
            <CardContent className="pt-4">
              <div className="space-y-2">
                <Label htmlFor={`caption-${image.id}`}>Caption</Label>
                <Input
                  id={`caption-${image.id}`}
                  value={image.caption}
                  onChange={(e) => handleCaptionChange(image.id, e.target.value)}
                  placeholder="Enter image caption"
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="destructive" size="sm" className="w-full" onClick={() => handleDeleteImage(image.id)}>
                <Trash2 className="mr-2 h-4 w-4" />
                Delete Image
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}

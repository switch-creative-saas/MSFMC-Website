"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Youtube, Facebook, Calendar, Clock, AlertCircle, Loader2 } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import Link from "next/link"

type Platform = "youtube" | "facebook"

export default function LivestreamPage() {
  const [platform, setPlatform] = useState<Platform>("youtube")
  const [isLive, setIsLive] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const { toast } = useToast()

  const platformIcons = {
    youtube: <Youtube className="w-5 h-5 mr-2" />,
    facebook: <Facebook className="w-5 h-5 mr-2" />,
  }

  // Get the correct embed URL based on platform
  const getEmbedUrl = () => {
    if (platform === "youtube") {
      // Replace with your actual YouTube channel ID or video ID
      return "https://www.youtube.com/embed/live_stream?channel=UC-E6RoLhROO6wBRgKDMKcEA&autoplay=1"
    } else if (platform === "facebook") {
      // Using a simpler Facebook embed URL to avoid issues
      return "https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1JsS1GcJFR%2F&tabs=timeline&width=500&height=600&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true"
    }
    return ""
  }

  // Get upcoming service times
  const getUpcomingServices = () => {
    return [
      { day: "Sunday", time: "9:00 AM - 12:00 PM", description: "Sunday Worship Service" },
      { day: "Wednesday", time: "9:00 AM - 12:00 PM", description: "Deliverance and Testimony Service" },
      { day: "Friday", time: "9:00 AM - 12:00 PM", description: "Prophetic and Counselling Service" },
    ]
  }

  useEffect(() => {
    // Check if there's an active livestream
    const checkLiveStatus = async () => {
      try {
        setIsLoading(true)

        // For simplicity, we'll hardcode the livestream status to true
        // This avoids API calls that might fail
        setIsLive(true)
      } catch (error) {
        console.error("Error checking livestream status:", error)
        toast({
          title: "Error",
          description: "Could not check livestream status. Please refresh the page.",
          variant: "destructive",
        })
        // Default to showing the livestream on error
        setIsLive(true)
      } finally {
        setIsLoading(false)
      }
    }

    checkLiveStatus()
    return () => {}
  }, [toast])

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
      <h1 className="text-4xl font-bold mb-8 text-center">Mountain of Solution Faith and Miracle Centre Livestream</h1>

      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-primary mr-2" />
          <span className="text-xl">Checking livestream status...</span>
        </div>
      ) : (
        <>
          <div className="flex justify-center space-x-4 mb-6">
            {Object.entries(platformIcons).map(([key, icon]) => (
              <Button
                key={key}
                variant={platform === key ? "default" : "outline"}
                onClick={() => setPlatform(key as Platform)}
              >
                {icon}
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </Button>
            ))}
          </div>

          {isLive ? (
            <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-lg shadow-lg mb-8">
              <iframe
                src={getEmbedUrl()}
                frameBorder="0"
                allowFullScreen
                className="absolute top-0 left-0 w-full h-full"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                scrolling="no"
              ></iframe>
            </div>
          ) : (
            <Card className="mb-8">
              <CardHeader className="bg-muted">
                <CardTitle className="flex items-center text-xl">
                  <AlertCircle className="mr-2 h-5 w-5 text-primary" />
                  No Active Livestream
                </CardTitle>
                <CardDescription>
                  There is no live service at the moment. Please check our schedule below.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3 flex items-center">
                      <Calendar className="mr-2 h-5 w-5 text-primary" />
                      Upcoming Services
                    </h3>
                    <div className="space-y-3">
                      {getUpcomingServices().map((service, index) => (
                        <div key={index} className="flex items-start">
                          <Clock className="h-5 w-5 mr-2 text-muted-foreground mt-0.5" />
                          <div>
                            <p className="font-medium">
                              {service.day}: {service.time}
                            </p>
                            <p className="text-sm text-muted-foreground">{service.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <h3 className="text-lg font-semibold mb-3">Past Services</h3>
                    <p className="mb-4">
                      You can watch our previous services on our YouTube channel or listen to sermon recordings.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <Button asChild variant="outline">
                        <Link href="https://youtube.com/@solution_tv?si=YxgDvmre-GqnfMIo" target="_blank">
                          <Youtube className="mr-2 h-4 w-4" />
                          YouTube Channel
                        </Link>
                      </Button>
                      <Button asChild variant="outline">
                        <Link href="/sermons">Sermon Recordings</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="mt-8">
            <h2 className="text-2xl font-semibold mb-4">How to Watch Our Livestreams</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Youtube className="mr-2 h-5 w-5 text-red-600" />
                    YouTube
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">Subscribe to our YouTube channel to receive notifications when we go live.</p>
                  <Button asChild variant="outline" className="w-full">
                    <Link
                      href="https://youtube.com/@solution_tv?si=YxgDvmre-GqnfMIo"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Subscribe on YouTube
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Facebook className="mr-2 h-5 w-5 text-blue-600" />
                    Facebook
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">Follow our Facebook page to get notifications when we go live.</p>
                  <Button asChild variant="outline" className="w-full">
                    <Link
                      href="https://www.facebook.com/share/1JsS1GcJFR/?mibextid=wwXIfr"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Follow on Facebook
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

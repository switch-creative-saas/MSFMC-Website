"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/components/ui/use-toast"
import { Loader2, Save, Youtube, Facebook } from "lucide-react"

export default function LivestreamAdminPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isLive, setIsLive] = useState(false)
  const [youtubeId, setYoutubeId] = useState("")
  const [isSaving, setIsSaving] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    // Fetch current livestream settings
    const fetchSettings = async () => {
      try {
        setIsLoading(true)
        // This would be a real API endpoint in production
        // For now, we'll simulate it
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Simulated response
        const settings = {
          isLive: false,
          youtubeId: "",
        }

        setIsLive(settings.isLive)
        setYoutubeId(settings.youtubeId)
      } catch (error) {
        console.error("Error fetching livestream settings:", error)
        toast({
          title: "Error",
          description: "Could not load livestream settings",
          variant: "destructive",
        })
      } finally {
        setIsLoading(false)
      }
    }

    fetchSettings()
  }, [toast])

  const handleSave = async () => {
    try {
      setIsSaving(true)
      // This would be a real API endpoint in production
      // For now, we'll simulate it
      await new Promise((resolve) => setTimeout(resolve, 1500))

      toast({
        title: "Success",
        description: `Livestream is now ${isLive ? "active" : "inactive"}`,
      })
    } catch (error) {
      console.error("Error saving livestream settings:", error)
      toast({
        title: "Error",
        description: "Could not save livestream settings",
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-16 flex justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-xl">Loading livestream settings...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
      <h1 className="text-4xl font-bold mb-8 text-center">Livestream Administration</h1>

      <div className="max-w-3xl mx-auto">
        <Tabs defaultValue="youtube">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="youtube" className="flex items-center">
              <Youtube className="mr-2 h-4 w-4" />
              YouTube
            </TabsTrigger>
            <TabsTrigger value="facebook" className="flex items-center">
              <Facebook className="mr-2 h-4 w-4" />
              Facebook
            </TabsTrigger>
          </TabsList>

          <TabsContent value="youtube">
            <Card>
              <CardHeader>
                <CardTitle>YouTube Livestream Settings</CardTitle>
                <CardDescription>
                  Configure your YouTube livestream settings here. These settings will override automatic detection.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="livestream-active">Livestream Active</Label>
                    <p className="text-sm text-muted-foreground">Manually override the livestream status</p>
                  </div>
                  <Switch id="livestream-active" checked={isLive} onCheckedChange={setIsLive} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="youtube-id">YouTube Video ID (Optional)</Label>
                  <Input
                    id="youtube-id"
                    placeholder="e.g., dQw4w9WgXcQ"
                    value={youtubeId}
                    onChange={(e) => setYoutubeId(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    If left empty, the system will use your channel's live stream
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>Preview</Label>
                  <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-lg bg-muted">
                    {isLive ? (
                      <iframe
                        src={
                          youtubeId
                            ? `https://www.youtube.com/embed/${youtubeId}`
                            : "https://www.youtube.com/embed/live_stream?channel=UC-E6RoLhROO6wBRgKDMKcEA"
                        }
                        frameBorder="0"
                        allowFullScreen
                        className="absolute top-0 left-0 w-full h-full"
                      ></iframe>
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <p className="text-muted-foreground">Livestream is currently inactive</p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button onClick={handleSave} disabled={isSaving} className="ml-auto">
                  {isSaving ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Save Settings
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="facebook">
            <Card>
              <CardHeader>
                <CardTitle>Facebook Livestream Settings</CardTitle>
                <CardDescription>Configure your Facebook livestream settings here</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Facebook livestream configuration will be available soon.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>How to Stream</CardTitle>
              <CardDescription>Follow these steps to set up your livestream</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">YouTube Streaming</h3>
                <ol className="list-decimal pl-5 space-y-2">
                  <li>
                    Go to{" "}
                    <a
                      href="https://studio.youtube.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      YouTube Studio
                    </a>
                  </li>
                  <li>Click on "Create" in the top-right corner and select "Go Live"</li>
                  <li>Set up your stream details (title, description, etc.)</li>
                  <li>Use OBS or another streaming software with your stream key</li>
                  <li>Start your stream in OBS</li>
                  <li>Once you're live on YouTube, toggle the "Livestream Active" switch above</li>
                </ol>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Facebook Streaming</h3>
                <ol className="list-decimal pl-5 space-y-2">
                  <li>Go to your church's Facebook page</li>
                  <li>Click on "Live" or "Live Video"</li>
                  <li>Set up your stream details</li>
                  <li>Use OBS with your Facebook stream key</li>
                  <li>Start your stream in OBS</li>
                </ol>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

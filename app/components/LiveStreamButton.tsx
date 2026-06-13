"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Video, Loader2 } from "lucide-react"

export default function LiveStreamButton({ variant = "default" }: { variant?: "default" | "outline" | "secondary" }) {
  const [isLive, setIsLive] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check if there's an active livestream
    const checkLiveStatus = async () => {
      const controller = new AbortController()
      const timeoutId = window.setTimeout(() => controller.abort(), 5000)

      try {
        setIsLoading(true)
        const response = await fetch("/api/check-livestream-status", {
          cache: "no-store",
          signal: controller.signal,
        })

        // Check if the response is ok before trying to parse JSON
        if (!response.ok) {
          setIsLive(false)
          return
        }

        const data = await response.json()
        setIsLive(data.isLive)
      } catch {
        // Default to not live on error
        setIsLive(false)
      } finally {
        window.clearTimeout(timeoutId)
        setIsLoading(false)
      }
    }

    checkLiveStatus()
    // Check less frequently to reduce API calls
    const interval = setInterval(checkLiveStatus, 300000) // Check every 5 minutes

    return () => clearInterval(interval)
  }, [])

  const handleClick = () => {
    router.push("/livestream")
  }

  if (isLoading) {
    return (
      <Button variant="outline" disabled className="animate-pulse">
        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
        Checking...
      </Button>
    )
  }

  return (
    <Button
      onClick={handleClick}
      variant={isLive ? "default" : variant}
      className={isLive ? "animate-pulse bg-red-600 hover:bg-red-700" : ""}
    >
      <Video className="w-5 h-5 mr-2" />
      {isLive ? "🔴 Watch Live Now" : "Livestream"}
    </Button>
  )
}

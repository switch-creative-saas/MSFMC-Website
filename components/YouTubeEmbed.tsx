"use client"

import Image from "next/image"
import { useState } from "react"

export default function YouTubeEmbed({ youtubeUrl, title = "Sermon video" }: { youtubeUrl: string; title?: string }) {
  const [loaded, setLoaded] = useState(false)

  const getVideoId = (url: string) => {
    const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|live\/)|youtu\.be\/)([^&\n?#]+)/)
    return match ? match[1] : null
  }

  const videoId = getVideoId(youtubeUrl)
  if (!videoId) {
    return null
  }

  const thumbnail = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`

  if (!loaded) {
    return (
      <button
        type="button"
        className="relative w-full h-full cursor-pointer group"
        onClick={() => setLoaded(true)}
        aria-label={`Play ${title}`}
      >
        <Image src={thumbnail} alt={`${title} thumbnail`} fill className="object-cover" />
        <span className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
          <span className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-lg">
            <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
      </button>
    )
  }

  return (
    <iframe
      src={embedUrl}
      title={title}
      className="w-full h-full"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
    />
  )
}

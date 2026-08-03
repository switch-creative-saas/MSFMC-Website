import Image from "next/image"
import type { MinistryPageData } from "@/sanity/lib/ministryPage"

type MinistryPageMediaProps = {
  ministryPage?: MinistryPageData | null
  fallbackSrc?: string
  alt: string
  caption?: string
}

export function MinistryPageMedia({ ministryPage, fallbackSrc, alt, caption }: MinistryPageMediaProps) {
  const src = ministryPage?.bannerImage?.asset?.url || ministryPage?.mainImage?.asset?.url || fallbackSrc

  if (!src) {
    return null
  }

  return (
    <div className="mb-8 flex justify-center">
      <div className="relative w-full max-w-3xl rounded-lg overflow-hidden shadow-lg">
        <Image src={src} alt={alt} width={1200} height={800} className="w-full" />
        {caption && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
            <p className="text-white text-sm md:text-base">{caption}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export function MinistryMeetingDetails({ ministryPage }: { ministryPage?: MinistryPageData | null }) {
  if (!ministryPage?.meetingDay && !ministryPage?.meetingTime) {
    return null
  }

  return (
    <p className="mb-4">
      <strong>Meeting:</strong> {[ministryPage.meetingDay, ministryPage.meetingTime].filter(Boolean).join(" at ")}
    </p>
  )
}

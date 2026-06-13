import TestimonyForm from "@/components/TestimonyForm"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Share Your Testimony | Mountain of Solution Faith and Miracle Center",
  description:
    "Share how God has moved in your life. Your testimony can inspire and encourage others in our church community.",
  keywords: "testimony, miracle, faith, church, God, blessing, Mountain of Solution",
}

export default function TestimoniesPage() {
  return <TestimonyForm />
}

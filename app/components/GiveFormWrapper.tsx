"use client"

import { Suspense } from "react"
import dynamic from "next/dynamic"

// Dynamically import the client-side component with ssr: false
const DynamicGiveForm = dynamic(() => import("./GiveForm"), { ssr: false })

export default function GiveFormWrapper() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DynamicGiveForm />
    </Suspense>
  )
}

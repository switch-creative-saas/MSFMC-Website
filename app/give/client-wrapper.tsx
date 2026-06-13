"use client"

import dynamic from "next/dynamic"
import { Suspense } from "react"

// Dynamically import the client-side components
const DynamicGiveForm = dynamic(() => import("../components/GiveForm"), { ssr: false })

export default function GiveFormWrapper() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DynamicGiveForm />
    </Suspense>
  )
}

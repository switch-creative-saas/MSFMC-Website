"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function ClientAdminButton() {
  const [isAdmin, setIsAdmin] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for the admin auth cookie
    try {
      // Simpler approach to check for the cookie
      const cookieString = document.cookie
      const isAuthenticated = cookieString.includes("msfmc-admin-auth=true")
      setIsAdmin(isAuthenticated)
    } catch (error) {
      console.error("Error checking admin status:", error)
      setIsAdmin(false)
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Don't render anything while loading or if not admin
  if (isLoading || !isAdmin) return null

  // Only render the button if the user is authenticated
  return (
    <div className="flex justify-center mt-8">
      <Button asChild variant="outline">
        <Link href="/admin/gallery/7th-anniversary">Manage Gallery Images</Link>
      </Button>
    </div>
  )
}

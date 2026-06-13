"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, Settings, LogOut } from "lucide-react"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ui/use-toast"

export default function AdminHeader() {
  const router = useRouter()
  const { toast } = useToast()

  const handleLogout = async () => {
    try {
      const response = await fetch("/api/admin/logout", {
        method: "POST",
      })

      if (response.ok) {
        toast({
          title: "Logged out",
          description: "You have been successfully logged out",
        })
        // Redirect to the login page after logout
        router.push("/admin/login")
      }
    } catch (error) {
      console.error("Logout error:", error)
      toast({
        title: "Logout error",
        description: "An error occurred during logout",
        variant: "destructive",
      })
    }
  }

  return (
    <header className="bg-primary text-white py-4">
      <div className="max-w-6xl mx-auto px-4 md:px-6 flex justify-between items-center">
        <Link href="/admin" className="text-xl font-bold">
          MSFMC Admin
        </Link>
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/">
              <Home className="mr-2 h-4 w-4" />
              View Site
            </Link>
          </Button>
          <Button variant="ghost" size="sm">
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Button>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>
    </header>
  )
}

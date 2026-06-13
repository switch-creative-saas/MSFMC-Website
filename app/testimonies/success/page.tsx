"use client"

import { useSearchParams } from "next/navigation"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Heart, Mail } from "lucide-react"
import Link from "next/link"

export default function TestimonySuccessPage() {
  const searchParams = useSearchParams()
  const mailtoUrl = searchParams.get("mailto")

  useEffect(() => {
    // Automatically open email client if mailto URL is provided
    if (mailtoUrl) {
      window.location.href = decodeURIComponent(mailtoUrl)
    }
  }, [mailtoUrl])

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12 px-4 md:px-6">
      <div className="max-w-2xl mx-auto">
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-6">
            <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-4" />
            <CardTitle className="text-3xl text-green-700">Thank You!</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div className="space-y-4">
              <p className="text-lg text-gray-700">
                Your testimony has been prepared and your email client should open automatically.
              </p>
              <p className="text-gray-600">If your email client didn't open, please manually send your testimony to:</p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="font-semibold text-red-600 flex items-center justify-center gap-2">
                  <Mail className="w-5 h-5" />
                  mosmiraclcenter@gmail.com
                </p>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
              <p className="text-sm text-yellow-800">
                <Heart className="w-4 h-4 inline mr-2" />
                We appreciate you sharing your testimony with us. Your story of God's goodness can inspire and encourage
                others in our church family.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-red-600 hover:bg-red-700">
                <Link href="/">Return to Home</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/testimonies">Share Another Testimony</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

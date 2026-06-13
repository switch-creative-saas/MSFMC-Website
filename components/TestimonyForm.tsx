"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Heart, Mail, Phone, User, CheckCircle, AlertCircle, ArrowLeft } from "lucide-react"
import { submitTestimony } from "@/app/actions/send-testimony"
import Link from "next/link"

export default function TestimonyForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [result, setResult] = useState<any>(null)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    setResult(null)

    const formData = new FormData(event.currentTarget)

    try {
      const response = await submitTestimony(formData)
      setResult(response)

      // If successful and there's a mailto URL, open it
      if (response.success && response.mailtoUrl) {
        // Small delay to ensure the success message is visible
        setTimeout(() => {
          window.open(response.mailtoUrl, "_blank")
        }, 1000)
      }
    } catch (error) {
      setResult({
        success: false,
        error: "An unexpected error occurred. Please try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetForm = () => {
    setResult(null)
  }

  // Success state
  if (result?.success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-yellow-50 py-12 px-4 md:px-6">
        <div className="max-w-2xl mx-auto">
          <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="pt-8">
              <div className="text-center space-y-6">
                <CheckCircle className="w-20 h-20 text-green-500 mx-auto" />
                <h2 className="text-3xl font-bold text-green-700">Thank You!</h2>
                <p className="text-lg text-gray-600">
                  Your testimony has been prepared and your email client should open automatically to send it to our
                  church leadership.
                </p>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-800">
                    <strong>Next Steps:</strong>
                    <br />
                    1. Check if your email client opened automatically
                    <br />
                    2. Review the pre-filled message
                    <br />
                    3. Click "Send" to deliver your testimony to mosmiraclcenter@gmail.com
                  </p>
                </div>

                {result.mailtoUrl && (
                  <Button
                    onClick={() => window.open(result.mailtoUrl, "_blank")}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Open Email Client Again
                  </Button>
                )}

                <div className="flex gap-4 justify-center">
                  <Button onClick={resetForm} variant="outline">
                    Share Another Testimony
                  </Button>
                  <Link href="/">
                    <Button className="bg-red-600 hover:bg-red-700 text-white">
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back to Home
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-yellow-50 py-12 px-4 md:px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <Heart className="w-16 h-16 text-red-600 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Share Your Testimony</h1>
          <p className="text-lg text-gray-600">
            We would love to hear how God has moved in your life. Your testimony can inspire and encourage others.
          </p>
        </div>

        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-2xl text-red-700">Tell Us Your Story</CardTitle>
            <CardDescription className="text-gray-600">Share how God has blessed you and your family</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    className="border-gray-300 focus:border-red-500 focus:ring-red-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="Enter your email"
                    className="border-gray-300 focus:border-red-500 focus:ring-red-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Phone Number (Optional)
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  className="border-gray-300 focus:border-red-500 focus:ring-red-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="testimony" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <Heart className="w-4 h-4" />
                  Your Testimony *
                </Label>
                <Textarea
                  id="testimony"
                  name="testimony"
                  required
                  rows={8}
                  placeholder="Share your testimony here... How has God moved in your life? What miracles have you experienced? How has the church impacted your journey?"
                  className="border-gray-300 focus:border-red-500 focus:ring-red-500 resize-none"
                  maxLength={2000}
                />
                <p className="text-xs text-gray-500">Maximum 2000 characters</p>
              </div>

              {result?.error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  {result.error}
                </div>
              )}

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-3 text-lg font-semibold transition-all duration-300 transform hover:scale-105"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Preparing Your Testimony...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Heart className="w-5 h-5" />
                    Share My Testimony
                  </div>
                )}
              </Button>
            </form>

            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>How it works:</strong> After submitting, your email client will open automatically with a
                pre-filled message to mosmiraclcenter@gmail.com. Simply click "Send" to deliver your testimony to our
                church leadership.
              </p>
            </div>

            <div className="mt-4 text-center">
              <Link href="/" className="text-red-600 hover:text-red-700 text-sm font-medium">
                ← Back to Home
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

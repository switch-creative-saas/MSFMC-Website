"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, MapPin, Clock, Copy, Check } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"

export default function Contact() {
  const { toast } = useToast()
  const [copied, setCopied] = useState(false)
  const churchEmail = "mosmiraclecenter@gmail.com"
  const churchPhone = "+234-808-457-0486"
  const churchAddress = "Plot A50L, Dawaki Hill-Side Estate, Opposite Gwarimpa Bus-Stop, Abuja, Nigeria"

  const copyToClipboard = () => {
    navigator.clipboard.writeText(churchEmail)
    setCopied(true)
    toast({
      title: "Email copied to clipboard",
      description: "You can now paste it into your email app",
    })
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Contact MSFMC - Mountain of Solution Faith and Miracle Centre</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Get in touch with our <strong>Church in Abuja</strong> for prayer requests, service information, or to learn
          more about our
          <strong> Church of Christ</strong> community. Contact <strong>MSFMC</strong> for the{" "}
          <strong>Monday Double Anointing online program</strong>
          and other services at our <strong>Christian worship centre</strong>.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Get in Touch with Our Abuja Church</h2>
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="text-center space-y-6">
                <Mail className="h-12 w-12 mx-auto text-primary" aria-hidden="true" />
                <h3 className="text-xl font-semibold">Send us an Email</h3>
                <p className="mb-2">Contact MSFMC directly via email for prayer requests and inquiries.</p>
                <div className="flex flex-col space-y-3">
                  <Button asChild size="lg" className="w-full">
                    <a
                      href={`mailto:${churchEmail}?subject=Inquiry from MSFMC Church Website`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Send email to Mountain of Solution Faith and Miracle Centre"
                    >
                      Open Email App
                    </a>
                  </Button>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-background px-2 text-muted-foreground">or copy our email</span>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm flex-1 overflow-x-auto">
                      {churchEmail}
                    </code>
                    <Button
                      variant="outline"
                      size="sm"
                      className="ml-2"
                      onClick={copyToClipboard}
                      aria-label="Copy email address"
                    >
                      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    </Button>
                  </div>

                  <p className="text-xs text-muted-foreground mt-2">
                    If the button doesn't work, copy the email address and paste it into your email app.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-start">
                  <Phone className="h-5 w-5 mr-3 text-primary mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold">Phone</h3>
                    <a
                      href={`tel:${churchPhone}`}
                      className="text-primary hover:underline"
                      aria-label="Call Mountain of Solution Faith and Miracle Centre"
                    >
                      {churchPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <Mail className="h-5 w-5 mr-3 text-primary mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <a
                      href={`mailto:${churchEmail}`}
                      className="text-primary hover:underline"
                      aria-label="Email Mountain of Solution Faith and Miracle Centre"
                    >
                      {churchEmail}
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">MSFMC Church Information</h2>
          <Card className="mb-4">
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="mr-2 h-5 w-5 text-primary" aria-hidden="true" />
                Our Place of Worship Location
              </CardTitle>
            </CardHeader>
            <CardContent>
              <address className="mb-2 not-italic">
                <strong>MSFMC - Mountain of Solution Faith and Miracle Centre</strong>
                <br />
                {churchAddress}
              </address>
              <p className="text-sm text-gray-600 mb-4">
                Visit our <strong>Christian worship centre</strong> in the heart of Abuja for transformative worship
                experiences.
              </p>
              <Button asChild variant="outline" size="sm" className="mt-2">
                <a
                  href="https://maps.google.com/?q=Plot+A50L+Dawaki+Hill-Side+Estate+Opposite+Gwarimpa+Bus-Stop+Abuja+Nigeria"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View MSFMC location on Google Maps"
                >
                  View on Google Maps
                </a>
              </Button>
            </CardContent>
          </Card>

          <Card className="mb-4">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="mr-2 h-5 w-5 text-primary" aria-hidden="true" />
                Service Times at Our Abuja Church
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-2 rounded hover:bg-gray-50">
                  <span className="font-medium">Sundays:</span>
                  <time className="text-primary font-medium">9:00 AM - 12:00 PM</time>
                </div>
                <div className="flex justify-between items-center p-2 rounded hover:bg-gray-50">
                  <span className="font-medium">Monday Double Anointing (Online):</span>
                  <time className="text-primary font-medium">3:50 PM - 5:00 PM</time>
                </div>
                <div className="flex justify-between items-center p-2 rounded hover:bg-gray-50">
                  <span className="font-medium">Wednesdays:</span>
                  <time className="text-primary font-medium">9:00 AM - 12:00 PM</time>
                </div>
                <div className="flex justify-between items-center p-2 rounded hover:bg-gray-50">
                  <span className="font-medium">Fridays:</span>
                  <time className="text-primary font-medium">9:00 AM - 12:30 PM</time>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <section className="w-full mb-12">
        <h2 className="text-2xl font-semibold mb-4">Find Our Church in Abuja</h2>
        <Card>
          <CardContent className="p-4">
            <div className="w-full overflow-hidden rounded-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d800.8345042135178!2d7.406219000866213!3d9.125270036036618!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m5!1s0x104ddf2f163b7bd3%3A0xf895f50979654da4!2sMountain%20Of%20Solution%20Miracle%20Center%2C%20Estate%2C%20Dutse%20Alhaji!3m2!1d9.1255401!2d7.406460699999999!4m0!5e1!3m2!1sen!2sng!4v1743094007029!5m2!1sen!2sng"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-lg"
                title="MSFMC - Mountain of Solution Faith and Miracle Centre Location Map"
              />
            </div>
          </CardContent>
        </Card>
        <div className="mt-4 text-sm text-gray-500">
          <p>
            Click on the map to open it in Google Maps for directions to our <strong>Church in Abuja</strong>.
          </p>
        </div>
      </section>

      {/* SEO and Backlinks Section */}
      <section className="bg-gray-50 rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-6 text-center">Connect with Other Churches and Christian Communities</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-4 bg-white rounded border">
            <h3 className="font-semibold mb-2">Churches in Nigeria</h3>
            <a
              href="https://www.nigerianchurches.net"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline text-sm"
            >
              Find Churches in Nigeria
            </a>
          </div>
          <div className="p-4 bg-white rounded border">
            <h3 className="font-semibold mb-2">Abuja Churches Directory</h3>
            <a
              href="https://www.abujachurches.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline text-sm"
            >
              Explore Abuja Churches
            </a>
          </div>
          <div className="p-4 bg-white rounded border">
            <h3 className="font-semibold mb-2">Christian Prayer Resources</h3>
            <a
              href="https://www.prayerrequest.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline text-sm"
            >
              Submit Prayer Requests
            </a>
          </div>
          <div className="p-4 bg-white rounded border">
            <h3 className="font-semibold mb-2">Faith Communities</h3>
            <a
              href="https://www.christiancommunity.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline text-sm"
            >
              Join Faith Communities
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

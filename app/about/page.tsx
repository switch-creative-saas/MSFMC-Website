import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"
import Breadcrumb from "../components/Breadcrumb"
import type { Metadata } from "next"
import { sanityFetch } from "@/sanity/lib/client"

export const metadata: Metadata = {
  title: "About MSFMC - Mountain of Solution Faith and Miracle Centre | Church in Abuja",
  description:
    "Learn about MSFMC - Mountain of Solution Faith and Miracle Centre, a leading Church in Abuja, Nigeria. Discover our history, mission, vision, and leadership under Prophets Adenuga Twins at our Christian worship centre.",
  keywords: [
    "About MSFMC",
    "Mountain of Solution",
    "Church in Abuja",
    "Church history",
    "Prophets Adenuga Twins",
    "Church of Christ",
    "Christian worship centre",
    "faith and miracle centre",
    "Place of Worship",
    "Abuja Church",
  ],
  openGraph: {
    title: "About MSFMC - Mountain of Solution Faith and Miracle Centre",
    description: "Learn about our history, mission, vision, and leadership at the leading Church in Abuja, Nigeria",
    type: "website",
  },
  alternates: {
    canonical: "https://mountainofsolution.org/about",
  },
}

export default async function AboutPage() {
  const aboutPage = await sanityFetch<{ missionStatement?: string } | null>(
    `*[_type == "aboutPage" && _id == "aboutPage"][0] { missionStatement }`,
    null,
  )
  const sections = [
    {
      title: "Our History",
      description: "Learn about our journey from humble beginnings to a global ministry and leading Church in Abuja",
      href: "/about/history",
    },
    {
      title: "Our Mission & Vision",
      description: "Discover our divine mandate and future aspirations as a faith and miracle centre",
      href: "/about/mission-vision",
    },
    {
      title: "Our Founders - Prophets Adenuga Twins",
      description: "Meet the visionary leaders behind Mountain of Solution and our Church of Christ community",
      href: "/about/founders",
    },
    {
      title: "Administration",
      description: "Learn about our church leadership and administrative structure at MSFMC",
      href: "/about/administration",
    },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6">
      <Breadcrumb items={[{ label: "About MSFMC", href: "/about" }]} />

      <div className="py-12">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-6">About MSFMC - Mountain of Solution Faith and Miracle Centre</h1>
          {aboutPage?.missionStatement ? (
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">{aboutPage.missionStatement}</p>
          ) : (
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Welcome to MSFMC - Mountain of Solution Faith and Miracle Centre, a leading{" "}
              <strong>Church in Abuja, Nigeria</strong>. Our <strong>Church of Christ</strong> community serves as a{" "}
              <strong>Place of Worship</strong> where miracles happen daily. Under the leadership of{" "}
              <strong>Prophets Adenuga Twins</strong>, our <strong>Christian worship centre</strong> has become a beacon
              of hope and transformation in Nigeria.
            </p>
          )}
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {sections.map((section) => (
            <Link key={section.title} href={section.href}>
              <Card className="h-full transition-transform hover:scale-105 hover:shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between text-lg">
                    {section.title}
                    <ArrowRight className="h-5 w-5 text-primary" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{section.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* SEO Content Section */}
        <section className="bg-gray-50 rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">Why Choose MSFMC as Your Church in Abuja?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center">
              <h3 className="font-semibold text-lg mb-2">Experienced Leadership</h3>
              <p className="text-gray-600">
                Led by renowned <strong>Prophets Adenuga Twins</strong> with years of ministry experience
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-lg mb-2">Comprehensive Programs</h3>
              <p className="text-gray-600">
                From <strong>Monday Double Anointing online program</strong> to weekly services
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-lg mb-2">Community Focus</h3>
              <p className="text-gray-600">
                Active <strong>Youth Fellowship</strong>, <strong>Men's Fellowship</strong>, and{" "}
                <strong>Virtuous women fellowship</strong>
              </p>
            </div>
          </div>
        </section>

        {/* Backlinks Section */}
        <section className="bg-white border rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-center">Connect with Other Churches and Christian Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-4 border rounded">
              <h3 className="font-semibold mb-2">Nigerian Churches Directory</h3>
              <p className="text-sm text-gray-600 mb-2">Find other churches in Nigeria</p>
              <a
                href="https://www.nigerianchurches.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline text-sm"
              >
                Visit Nigerian Churches Directory
              </a>
            </div>
            <div className="p-4 border rounded">
              <h3 className="font-semibold mb-2">Abuja Churches Network</h3>
              <p className="text-sm text-gray-600 mb-2">Connect with other Abuja churches</p>
              <a
                href="https://www.abujachurches.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline text-sm"
              >
                Explore Abuja Churches
              </a>
            </div>
            <div className="p-4 border rounded">
              <h3 className="font-semibold mb-2">Christian Worship Resources</h3>
              <p className="text-sm text-gray-600 mb-2">Enhance your worship experience</p>
              <a
                href="https://www.christianworship.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline text-sm"
              >
                Access Worship Resources
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

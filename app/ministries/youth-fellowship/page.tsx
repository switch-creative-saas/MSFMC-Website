import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Breadcrumb from "../../components/Breadcrumb"
import type { Metadata } from "next"
import { getMinistryPage } from "@/sanity/lib/ministryPage"
import { MinistryMeetingDetails, MinistryPageMedia } from "@/components/MinistryPageMedia"

export const metadata: Metadata = {
  title: "Youth Fellowship at MSFMC | Church in Abuja for Young People",
  description:
    "Join the Youth Fellowship at MSFMC - Mountain of Solution Faith and Miracle Centre. Our Church in Abuja offers dynamic youth programs, leadership development, and spiritual growth for young people in our Church of Christ community.",
  keywords: [
    "Youth Fellowship",
    "MSFMC",
    "Church in Abuja",
    "Young people church",
    "Youth ministry",
    "Church of Christ youth",
    "Christian youth fellowship",
    "Abuja youth church",
    "Mountain of Solution youth",
  ],
  openGraph: {
    title: "Youth Fellowship at MSFMC - Church in Abuja",
    description: "Dynamic youth programs and spiritual growth for young people at our Church in Abuja",
    type: "website",
  },
  alternates: {
    canonical: "https://mountainofsolution.org/ministries/youth-fellowship",
  },
}

export default async function YouthFellowshipPage() {
  const ministryPage = await getMinistryPage("youth")
  const events = [
    { name: "Youth Camp", date: "July 15-17, 2025" },
    { name: "Career Workshop", date: "August 5, 2025" },
    { name: "Praise Night", date: "September 20, 2025" },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Ministries", href: "/#ministries" },
          { label: "Youth Fellowship", href: "/ministries/youth-fellowship" },
        ]}
      />

      <div className="py-12">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Youth Fellowship at MSFMC</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join the vibrant <strong>Youth Fellowship</strong> at{" "}
            <strong>MSFMC - Mountain of Solution Faith and Miracle Centre</strong>, the leading{" "}
            <strong>Church in Abuja</strong> for young people seeking spiritual growth and community.
          </p>
        </header>

        <MinistryPageMedia ministryPage={ministryPage} alt="Youth Fellowship at Mountain of Solution Faith and Miracle Centre" />

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">About Our Youth Fellowship at MSFMC</CardTitle>
          </CardHeader>
          <CardContent>
            {ministryPage?.description ? (
              <p className="mb-4">{ministryPage.description}</p>
            ) : (
              <p className="mb-4">
                Founded in 2020, our <strong>Youth Fellowship</strong> at <strong>MSFMC</strong> is dedicated to
                empowering the next generation with faith and purpose. For the past 4 years, we have provided a platform
                for young people to grow spiritually, develop leadership skills, and make a positive impact in their
                communities. Our fellowship aligns with our
                <strong> Church of Christ</strong> mission of winning souls for Christ and ensuring their spiritual
                growth.
              </p>
            )}
            <MinistryMeetingDetails ministryPage={ministryPage} />
            <p className="mb-4">
              As part of our <strong>Church in Abuja</strong>, our youth ministry offers dynamic programs that combine
              traditional Christian values with contemporary worship styles, making our{" "}
              <strong>Christian worship centre</strong>a place where young people feel welcomed and valued.
            </p>
            <h3 className="text-xl font-semibold mb-2">Youth Fellowship Leadership</h3>
            {ministryPage?.leader && <p className="mb-4">Leader: {ministryPage.leader}</p>}
            <ul className="list-disc pl-6 mb-4">
              <li>Youth President: Bro. Seye Fadipe</li>
              <li>Vice President: Sis. Bisola Sedera</li>
              <li>Youth Secretary: Sis. Omotayo Oyeranmi</li>
              <li>Asst. Youth Secretary: Sis. Silver Oluwatosin</li>
              <li>Asst. Youth Secretary: Bro. Godsent Akojuru</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Upcoming Youth Fellowship Events</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {events.map((event, index) => (
                <li key={index} className="flex justify-between items-center border-b pb-2">
                  <span className="font-semibold">{event.name}</span>
                  <span className="text-gray-600">{event.date}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* SEO Content Section */}
        <section className="bg-gray-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-center">Why Join Youth Fellowship at Our Church in Abuja?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center">
              <h3 className="font-semibold text-lg mb-2">Spiritual Growth</h3>
              <p className="text-gray-600">
                Develop your relationship with God through prayer, Bible study, and fellowship
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-lg mb-2">Leadership Development</h3>
              <p className="text-gray-600">Build leadership skills and discover your calling in ministry</p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-lg mb-2">Community Impact</h3>
              <p className="text-gray-600">Make a positive difference in Abuja and beyond through service projects</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Breadcrumb from "../../components/Breadcrumb"

export default function FoundersPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6">
      <Breadcrumb
        items={[
          { label: "About", href: "/about" },
          { label: "Founders", href: "/about/founders" },
        ]}
      />

      <div className="py-12">
        <h1 className="text-4xl font-bold mb-8 text-center">Our Founders</h1>

        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-primary text-center">Prophets Adenuga Twins</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="relative h-[500px] rounded-lg overflow-hidden">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/prophets.jpg-O7TwfajGMNbn9MOPyUJa1GWs4F7EaR.jpeg"
                  alt="Prophets Adenuga Twins in traditional attire"
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              <div className="text-center">
                <h2 className="text-xl font-semibold mb-2">Founders & General Overseers</h2>
                <p className="text-gray-700">
                  The Prophets Adenuga Twins are the visionary founders and General Overseers of Mountain of Solution
                  Faith and Miracle Centre. Their ministry is a testament to divine calling, spiritual obedience, and
                  unwavering faith in God's promises.
                </p>
              </div>

              <div className="space-y-4 prose max-w-none">
                <h3 className="text-lg font-semibold">Divine Calling and Ministry Formation</h3>
                <p>
                  Between 2009 and 2018, the Prophets Adenuga Twins experienced a series of divine encounters and
                  revelations that shaped their spiritual journey. Initially career teachers with plans to establish a
                  school, they recognized that God had a different purpose for their lives. Following divine
                  instruction, they relocated from Lagos to Abuja on June 13, 2011, a pivotal move that would eventually
                  lead to the birth of Mountain of Solution Faith and Miracle Centre.
                </p>

                <p>
                  Their story is one of faithful obedience. On January 15, 2018, during their search for a ministry
                  location, they were divinely led to what would become the Mountain of Solution. Despite initial
                  hesitation about the site, which was on fire and seemed unsuitable, the Holy Spirit instructed them on
                  January 28, 2018, to accept the location. Their obedience to this instruction marked the beginning of
                  a remarkable spiritual journey.
                </p>

                <h3 className="text-lg font-semibold">Prophetic Leadership</h3>
                <p>
                  The Prophets Adenuga Twins are distinguished by their exceptional prophetic gifts and commitment to
                  spiritual integrity. Following a 7-day sanctification process for the mountain, God revealed to them
                  the name "Mountain of Solution" and provided detailed instructions regarding the ministry's vision,
                  practices, and operations. The Holy Spirit specifically revealed Psalms 89 and 65 as the foundation
                  for the ministry's activities and programs, later adding Psalm 33 to further guide their spiritual
                  direction.
                </p>

                <p>
                  Under their leadership, the ministry held its first service on February 7, 2018, with 24 worshippers
                  in attendance. Since then, they have faithfully followed divine instructions, establishing key
                  services including the Sunday worship service, the monthly thanksgiving service on the first Wednesday
                  of every month, and the yearly gathering of praise and thanksgiving celebrated within the first
                  quarter of each year.
                </p>

                <h3 className="text-lg font-semibold">Vision and Impact</h3>
                <p>
                  The Prophets Adenuga Twins lead with a clear mission: to win souls for Christ, ensure their spiritual
                  growth and actively engage in the service of humanity. Their vision is to build one of the largest and
                  most spiritually vibrant churches in the world, guided by the covenant promises revealed in Psalm 89.
                </p>

                <p>
                  Their leadership is characterized by humility, faithfulness, and a deep reliance on God's guidance.
                  They never set out to establish a church but were obedient to God's call, which led to the birth of
                  this impactful ministry. Through their obedience and commitment to the vision, they have built a
                  ministry that not only worships God in spirit and truth but also reaches out to the lost, the needy,
                  and the broken, fulfilling God's covenant and purpose for their lives.
                </p>

                <p>
                  Today, the Prophets Adenuga Twins continue to lead the Mountain of Solution Faith and Miracle Centre
                  with prophetic insight, pastoral care, and a dedication to seeing lives transformed through the power
                  of faith and divine intervention.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

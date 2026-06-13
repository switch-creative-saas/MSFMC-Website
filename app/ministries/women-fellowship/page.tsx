import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Breadcrumb from "../../components/Breadcrumb"

export default function WomenFellowshipPage() {
  const events = [
    { name: "Women's Conference", date: "May 20-22, 2025" },
    { name: "Mother's Day Celebration", date: "May 10, 2025" },
    { name: "Bible Study Workshop", date: "July 8, 2025" },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Ministries", href: "/#ministries" },
          { label: "Virtuous Women Fellowship", href: "/ministries/women-fellowship" },
        ]}
      />

      <div className="py-12">
        <h1 className="text-4xl font-bold mb-8 text-center">Virtuous Women Fellowship</h1>

        <div className="mb-8 flex justify-center">
          <div className="relative w-full max-w-3xl rounded-lg overflow-hidden shadow-lg">
            <Image
              src="/images/womens-fellowship.png"
              alt="1st Women's Anniversary at Mountain of Solution, Faith and Miracle Centre"
              width={1200}
              height={800}
              className="w-full"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <p className="text-white text-sm md:text-base">
                1st Women's Anniversary Celebration at Mountain of Solution, Faith and Miracle Centre
              </p>
            </div>
          </div>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">About Our Women Fellowship</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">
              Founded in 2021, our Virtuous Women Fellowship is dedicated to empowering women through faith, love, and
              service. For the past 3 years, we have provided a nurturing environment for women to grow spiritually,
              develop their God-given talents, and make a positive impact in their families and communities. Our
              fellowship aligns with the church's mission of promoting unity and love among members and the society at
              large.
            </p>
            <p className="mb-4">
              The fellowship celebrates its anniversary annually, bringing together women from all walks of life to
              worship, fellowship, and celebrate God's faithfulness. Our members are committed to supporting one another
              through prayer, counseling, and practical assistance in times of need.
            </p>
            <h3 className="text-xl font-semibold mb-2">Leadership</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>Women Leader: Pastor (Mrs.) Jane Odigie</li>
              <li>Assistant Women Leader: Mrs. Modupe Jejelaye</li>
              <li>Secretary: Mrs. Orubo</li>
              <li>Assistant Secretary: Mrs. Comfort Akojuru</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Upcoming Events</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {events.map((event, index) => (
                <li key={index} className="flex justify-between items-center border-b pb-2">
                  <span className="font-semibold">{event.name}</span>
                  <span className="text-gray-600">{event.date}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

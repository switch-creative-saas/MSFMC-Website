import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Breadcrumb from "../../components/Breadcrumb"
import { getMinistryPage } from "@/sanity/lib/ministryPage"
import { MinistryMeetingDetails, MinistryPageMedia } from "@/components/MinistryPageMedia"

export default async function ChildrensChurchPage() {
  const ministryPage = await getMinistryPage("children")
  const events = [
    { name: "Vacation Bible School", date: "August 1-5, 2025" },
    { name: "Children's Day Celebration", date: "May 27, 2025" },
    { name: "Christmas Pageant", date: "December 20, 2025" },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Ministries", href: "/#ministries" },
          { label: "Children's Church", href: "/ministries/childrens-church" },
        ]}
      />

      <div className="py-12">
        <h1 className="text-4xl font-bold mb-8 text-center">Children's Church</h1>

        <MinistryPageMedia ministryPage={ministryPage} alt="Children's Church at Mountain of Solution Faith and Miracle Centre" />

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">About Our Children's Church</CardTitle>
          </CardHeader>
          <CardContent>
            {ministryPage?.description ? (
              <p className="mb-4">{ministryPage.description}</p>
            ) : (
              <p className="mb-4">
                Established in 2022, our Children's Church is dedicated to nurturing young hearts in faith and love. For
                the past 2 years, we have provided a fun, safe, and engaging environment for children to learn about
                God's love, develop strong moral values, and build lasting friendships. Our ministry aligns with the
                church's mission of raising spirit-filled Christians from an early age.
              </p>
            )}
            <MinistryMeetingDetails ministryPage={ministryPage} />
            <h3 className="text-xl font-semibold mb-2">Leadership</h3>
            {ministryPage?.leader && <p className="mb-4">Leader: {ministryPage.leader}</p>}
            <ul className="list-disc pl-6 mb-4">
              <li>Children's Pastor: Sister Mary Okorie</li>
              <li>Assistant Coordinator: Brother Peter Adeyemi</li>
              <li>Sunday School Superintendent: Sister Joy Nwosu</li>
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

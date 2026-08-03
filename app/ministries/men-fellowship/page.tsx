import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Breadcrumb from "../../components/Breadcrumb"
import { getMinistryPage } from "@/sanity/lib/ministryPage"
import { MinistryMeetingDetails, MinistryPageMedia } from "@/components/MinistryPageMedia"

export default async function MenFellowshipPage() {
  const ministryPage = await getMinistryPage("men")
  const events = [
    { name: "Men's Retreat", date: "June 10-12, 2025" },
    { name: "Father's Day Celebration", date: "June 21, 2025" },
    { name: "Leadership Seminar", date: "August 15, 2025" },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Ministries", href: "/#ministries" },
          { label: "Men Fellowship", href: "/ministries/men-fellowship" },
        ]}
      />

      <div className="py-12">
        <h1 className="text-4xl font-bold mb-8 text-center">Men Fellowship</h1>

        <MinistryPageMedia ministryPage={ministryPage} alt="Men Fellowship at Mountain of Solution Faith and Miracle Centre" />

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">About Our Men Fellowship</CardTitle>
          </CardHeader>
          <CardContent>
            {ministryPage?.description ? (
              <p className="mb-4">{ministryPage.description}</p>
            ) : (
              <p className="mb-4">
                Established in 2021, our Men Fellowship is committed to bringing men closer to God and fostering
                spiritual growth. For the past 3 years, we have provided a supportive environment for men to share their
                faith journey, develop strong Christian values, and become effective leaders in their families and
                communities. Our fellowship is aligned with the church's vision of raising spirit-filled Christians who
                worship God for who He is.
              </p>
            )}
            <MinistryMeetingDetails ministryPage={ministryPage} />
            <h3 className="text-xl font-semibold mb-2">Leadership</h3>
            {ministryPage?.leader && <p className="mb-4">Leader: {ministryPage.leader}</p>}
            <ul className="list-disc pl-6 mb-4">
              <li>Men Leader: Mr. Gbenga Bejide</li>
              <li>Assistant Men leader: Brother Emmanuel Nwosu</li>
              <li>Secretary: Brother Daniel Okafor</li>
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

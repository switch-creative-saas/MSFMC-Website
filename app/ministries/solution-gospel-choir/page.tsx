import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Breadcrumb from "../../components/Breadcrumb"
import { getMinistryPage } from "@/sanity/lib/ministryPage"
import { MinistryMeetingDetails, MinistryPageMedia } from "@/components/MinistryPageMedia"

export default async function SolutionGospelChoirPage() {
  const ministryPage = await getMinistryPage("choir")
  const events = [
    { name: "Easter Concert", date: "April 12, 2025" },
    { name: "Worship Night", date: "June 15, 2025" },
    { name: "Christmas Carol", date: "December 23, 2025" },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Ministries", href: "/#ministries" },
          { label: "Solution Gospel Choir", href: "/ministries/solution-gospel-choir" },
        ]}
      />

      <div className="py-12">
        <h1 className="text-4xl font-bold mb-8 text-center">Solution Gospel Choir</h1>

        <MinistryPageMedia
          ministryPage={ministryPage}
          fallbackSrc="/images/solution-gospel-choir-new.jpeg"
          alt="Solution Gospel Choir in their yellow and blue traditional attire"
          caption="Solution Gospel Choir in their distinctive blue and gold traditional attire with yellow berets"
        />

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">About Our Choir</CardTitle>
          </CardHeader>
          <CardContent>
            {ministryPage?.description ? (
              <p className="mb-4">{ministryPage.description}</p>
            ) : (
              <p className="mb-4">
                Established in 2018, the Solution Gospel Choir is the heartbeat of worship at Mountain of Solution,
                Faith and Miracle Centre. For the past 6 years, our choir has been dedicated to leading the congregation
                in spirit-filled praise and worship, creating an atmosphere for divine encounters. Our ministry aligns
                with the church's foundation in Psalms 89, 65, and 33, emphasizing the importance of praise and worship.
              </p>
            )}
            <MinistryMeetingDetails ministryPage={ministryPage} />
            <p className="mb-4">
              The choir is known for their distinctive yellow and blue robes, symbolizing the joy and peace that comes
              through worship. Our repertoire includes traditional hymns, contemporary gospel songs, and original
              compositions that reflect our unique cultural heritage and spiritual journey.
            </p>
            <h3 className="text-xl font-semibold mb-2">Leadership</h3>
            {ministryPage?.leader && <p className="mb-4">Leader: {ministryPage.leader}</p>}
            <ul className="list-disc pl-6 mb-4">
              <li>Choir Director: Mr. Abimbola Kolawole</li>
              <li>Assistant Director: Mrs. Omotayo Oyeranmi</li>
              <li>Secretary: Mrs. Tolamise Bamise</li>
              <li>Assistant Secretary: Sis. Sarah Adenuga</li>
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

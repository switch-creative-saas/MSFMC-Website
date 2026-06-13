import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Breadcrumb from "../../components/Breadcrumb"

export default function MissionVisionPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6">
      <Breadcrumb
        items={[
          { label: "About", href: "/about" },
          { label: "Mission & Vision", href: "/about/mission-vision" },
        ]}
      />

      <div className="py-12">
        <h1 className="text-4xl font-bold mb-8 text-center">Our Mission, Vision, and Objectives</h1>

        <div className="grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-primary">Mission Statement</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg">
                To relentlessly and consistently win souls for christ and ensure that every soul won is established in
                the faith, heavenly bound and actively committed to the service of humnity.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-primary">Vision Statement</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg">
                To be a leading prophetic voice in this generation, bringing divine solutions to nations and
                establishing centers of faith and miracles across the globe, where millions of lives are transformed
                through the power of faith and divine intervention.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-primary">Aims and Objectives</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-6 space-y-4">
                <li>
                  To continually feed God's precious people with sound instructions from the word of God so as to live
                  impactful and heaven bound life.
                </li>
                <li>
                  To organize and convene conferences, crusades, conventions, seminars, and workshop in Nigeria and in
                  other parts of the world from time to time for Spiritual edifications of mankind.
                </li>
                <li>To raise Spirit-filled end time Christians who worship God for who He is.</li>
                <li>
                  To train and ordain ministers of the Gospel of Jesus Christ for the purpose of spreading the Goodnews.
                </li>
                <li>To have worship centres in all parts of Nigeria and the world at large.</li>
                <li>
                  To foster and promote unity and love of God Almighty among members of Mountain of Solution Faith and
                  Miracle Centre and the society at large.
                </li>
                <li>
                  To mobilize God's precious redeemed people who have burning desire for soul wining, through mass soul
                  wining outreach programmes.
                </li>
                <li>
                  To minister to the material needs of the members and extend the same gesture to the larger society;
                  most especially the orphans, widows/widowers, needy (less priviledged), hospital and prisons through
                  our special welfare strategies and programmes.
                </li>
                <li>To utilize modern technology and media for spreading the gospel message.</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-primary">Our Core Values</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-6 space-y-4">
                <li>
                  <strong>Faith:</strong> Unwavering belief in God's power to perform miracles and provide solutions.
                </li>
                <li>
                  <strong>Love:</strong> Demonstrating Christ's love in all our interactions and ministries.
                </li>
                <li>
                  <strong>Integrity:</strong> Maintaining the highest standards of honesty and ethical conduct.
                </li>
                <li>
                  <strong>Excellence:</strong> Striving for excellence in all aspects of our ministry and service.
                </li>
                <li>
                  <strong>Empowerment:</strong> Equipping believers to walk in their God-given authority and purpose.
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

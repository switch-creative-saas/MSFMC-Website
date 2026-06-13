import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Breadcrumb from "../../components/Breadcrumb"

export default function AdministrationPage() {
  const pastors = [
    "Pastor Sunday Ukeka",
    "Pastor Okechukwu Ejiogu",
    "Pastor (Dr.) Timothy Akojuru",
    "Pastor Kenneth Uyeh",
    "Pastor Inyang",
    "Pastor Edison",
    "Pastor Toyosi Adekoya",
    "Pastor Adura-gbemi Arowoshola",
    "Pastor (Mrs.) Taiwo Adenuga",
    "Pastor (Mrs.) Kehinde Adenuga",
    "Pastor (Mrs.) Jane Odigie",
    "Pastor (Mrs.) Christiana Erewa",
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6">
      <Breadcrumb
        items={[
          { label: "About", href: "/about" },
          { label: "Administration", href: "/about/administration" },
        ]}
      />

      <div className="py-12">
        <h1 className="text-4xl font-bold mb-8 text-center">Church Administration</h1>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Leadership Structure</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">
              The Mountain of Solution Faith and Miracle Centre is led by our fathers in the Lord, Prophets Adenuga
              Twins, with the support of the pastors, the elders forum and the secretariat.
            </p>
            <h3 className="text-xl font-semibold mb-2">Pastoral Team</h3>
            <ul className="list-disc pl-6 mb-4">
              {pastors.map((pastor, index) => (
                <li key={index}>{pastor}</li>
              ))}
            </ul>
            <h3 className="text-xl font-semibold mb-2">Elders Forum</h3>
            <p>Our esteemed Elders Forum provides wisdom, guidance, and support to the church leadership.</p>
            <h3 className="text-xl font-semibold mt-4 mb-2">Secretariat</h3>
            <p>
              The church secretariat manages the day-to-day administrative functions, ensuring smooth operations and
              effective communication within the church community.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Our Commitment</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              Together, this dedicated team works tirelessly to fulfill the vision and mission of Mountain of Solution
              Faith and Miracle Centre, ensuring that we continue to be a beacon of hope, faith, and divine intervention
              in our community and beyond.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

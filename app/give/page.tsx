import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import GiveFormWrapper from "./client-wrapper"

export default function GivePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
      <h1 className="text-4xl font-bold mb-8 text-center">Give to Mountain of Solution Faith and Miracle Centre</h1>
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Online Giving with GTpay</CardTitle>
            <CardDescription>Securely give your tithes and offerings online using GTpay.</CardDescription>
          </CardHeader>
          <CardContent>
            <GiveFormWrapper />
          </CardContent>
        </Card>

        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle>Naira Account</CardTitle>
              <CardDescription>
                You can also give via bank transfer using the following account details:
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold">Account Name</h3>
                  <p>Mountain of Solution Faith and Miracle Centre</p>
                </div>
                <div>
                  <h3 className="font-semibold">Bank Name</h3>
                  <p>Guarantee Trust Bank</p>
                </div>
                <div>
                  <h3 className="font-semibold">Account Number</h3>
                  <p>0494224758</p>
                </div>
                <div>
                  <h3 className="font-semibold">Swift Code</h3>
                  <p> </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle>Dollar Account</CardTitle>
              <CardDescription>
                You can also give via bank transfer using the following account details:
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold">Account Name</h3>
                  <p>Mountain of Solution Faith and Miracle Centre</p>
                </div>
                <div>
                  <h3 className="font-semibold">Bank Name</h3>
                  <p>Guarantee Trust Bank</p>
                </div>
                <div>
                  <h3 className="font-semibold">Account Number</h3>
                  <p>0494224772</p>
                </div>
                <div>
                  <h3 className="font-semibold">Swift Code</h3>
                  <p> </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle>Euro Account</CardTitle>
              <CardDescription>
                You can also give via bank transfer using the following account details:
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold">Account Name</h3>
                  <p>Mountain of Solution Faith and Miracle Centre</p>
                </div>
                <div>
                  <h3 className="font-semibold">Bank Name</h3>
                  <p>Guarantee Trust Bank</p>
                </div>
                <div>
                  <h3 className="font-semibold">Account Number</h3>
                  <p>0494224617</p>
                </div>
                <div>
                  <h3 className="font-semibold">Swift Code</h3>
                  <p> </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle>Project Account</CardTitle>
              <CardDescription>
                You can also give via bank transfer using the following account details for church projects:
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold">Account Name</h3>
                  <p>Mountain of Solution Faith and Miracle Centre (Project Account)</p>
                </div>
                <div>
                  <h3 className="font-semibold">Bank Name</h3>
                  <p>Guarantee Trust Bank</p>
                </div>
                <div>
                  <h3 className="font-semibold">Account Number</h3>
                  <p>0494224789</p>
                </div>
                <div>
                  <h3 className="font-semibold">Swift Code</h3>
                  <p> </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

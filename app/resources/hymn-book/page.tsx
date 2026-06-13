import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, FileText, ExternalLink, BookOpen } from "lucide-react"
import Breadcrumb from "../../components/Breadcrumb"

export default function HymnBookPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6">
      <Breadcrumb
        items={[
          { label: "Resources", href: "/resources" },
          { label: "Hymn Book", href: "/resources/hymn-book" },
        ]}
      />

      <div className="py-12">
        <h1 className="text-4xl font-bold mb-8 text-center">MSFMC Hymn Book</h1>

        <div className="max-w-2xl mx-auto">
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">Access Our Hymn Book</CardTitle>
              <CardDescription>
                Our comprehensive collection of hymns and spiritual songs for personal devotion and corporate worship.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-muted p-4 rounded-lg">
                <h3 className="font-semibold flex items-center mb-2">
                  <BookOpen className="mr-2 h-5 w-5 text-primary" />
                  Mobile-Friendly Options
                </h3>
                <p className="text-sm mb-4">Choose the option that works best for your device:</p>

                <div className="grid gap-3">
                  <Button asChild size="lg" className="w-full justify-start">
                    <Link
                      href="https://docs.google.com/file/d/1UaGx_N2Eu-J706hjq9vuXvdvYiTL_5X9/export?format=pdf"
                      className="flex items-center"
                    >
                      <Download className="mr-2 h-5 w-5" />
                      <span>Download as PDF</span>
                    </Link>
                  </Button>

                  <Button asChild variant="outline" size="lg" className="w-full justify-start">
                    <Link
                      href="https://docs.google.com/file/d/1UaGx_N2Eu-J706hjq9vuXvdvYiTL_5X9/edit?usp=docslist_api&filetype=msword"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center"
                    >
                      <FileText className="mr-2 h-5 w-5" />
                      <span>View in Google Docs</span>
                      <ExternalLink className="ml-auto h-4 w-4 opacity-70" />
                    </Link>
                  </Button>

                  <Button asChild variant="secondary" size="lg" className="w-full justify-start">
                    <Link
                      href="https://docs.google.com/file/d/1UaGx_N2Eu-J706hjq9vuXvdvYiTL_5X9/export?format=docx"
                      className="flex items-center"
                    >
                      <Download className="mr-2 h-5 w-5" />
                      <span>Download as Word Document</span>
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold">Tips for Mobile Users:</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>For the best experience, download the PDF version and use your device's built-in PDF reader</li>
                  <li>
                    If you have Google Drive installed, you can save the document to your Drive for offline access
                  </li>
                  <li>Most mobile browsers can open PDF files directly</li>
                  <li>For Word documents, you may need Microsoft Office or Google Docs app installed</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

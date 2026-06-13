import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Book, Music, FileText, ExternalLink } from "lucide-react"
import { sanityFetch } from "@/sanity/lib/client"

type ResourceItem = {
  _id: string
  title: string
  description?: string
  type?: "PDF Download" | "YouTube Video" | "Audio Message"
  category?: string
  youtubeUrl?: string
  pdfFile?: { asset?: { url?: string } }
  audioFile?: { asset?: { url?: string } }
}

const resources = [
  {
    title: "Church Hymn Book",
    description:
      "Access our comprehensive collection of hymns and spiritual songs for personal devotion and corporate worship.",
    icon: Book,
    content: (
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">Choose your preferred format:</p>
        <div className="grid grid-cols-1 gap-3">
          <Button asChild variant="outline" className="justify-start" size="lg">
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
          <Button asChild className="justify-start" size="lg">
            <Link
              href="https://docs.google.com/file/d/1UaGx_N2Eu-J706hjq9vuXvdvYiTL_5X9/export?format=pdf"
              className="flex items-center"
            >
              <Download className="mr-2 h-5 w-5" />
              <span>Download as PDF</span>
            </Link>
          </Button>
          <Button asChild variant="secondary" className="justify-start" size="lg">
            <Link
              href="https://docs.google.com/file/d/1UaGx_N2Eu-J706hjq9vuXvdvYiTL_5X9/export?format=docx"
              className="flex items-center"
            >
              <Download className="mr-2 h-5 w-5" />
              <span>Download as Word Doc</span>
            </Link>
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          Tip: For the best mobile experience, download as PDF and use your device's PDF reader.
        </p>
      </div>
    ),
  },
  {
    title: "Solution Gospel Choir",
    description: "Follow our choir on social media and stream their music on various platforms.",
    icon: Music,
    content: (
      <div className="space-y-4">
        <h3 className="font-semibold">Follow Us:</h3>
        <div className="flex space-x-4">
          <Link
            href="https://www.instagram.com/_solutiongospelchoir?igsh=MTA2dG9lOHU0b3V2NQ%3D%3D&utm_source=qr"
            className="text-blue-600 hover:underline"
          >
            Instagram
          </Link>
          <Link
            href="http://tiktok.com/@solution_gospelchoir?_t=ZN-8rh5Z0dRkla&_r=1"
            className="text-blue-600 hover:underline"
          >
            TikTok
          </Link>
        </div>
        <h3 className="font-semibold">Stream Our Music:</h3>
        <div className="flex space-x-4">
          <Link href="http://audiomack.com/goodgod2018" className="text-blue-600 hover:underline">
            Audiomack
          </Link>
        </div>
      </div>
    ),
  },
  // Add more resources here in the future
]

export default async function ResourcesPage() {
  const sanityResources = await sanityFetch<ResourceItem[]>(
    `*[_type == "resource"] | order(date desc) {
      _id,
      title,
      description,
      type,
      category,
      youtubeUrl,
      pdfFile { asset->{ url } },
      audioFile { asset->{ url } }
    }`,
    [],
  )

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
      <h1 className="text-4xl font-bold mb-8 text-center">Church Resources</h1>
      {sanityResources.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 mb-6">
          {sanityResources.map((resource) => (
            <Card key={resource._id} className="flex flex-col">
              <CardHeader>
                <CardTitle>{resource.title}</CardTitle>
                <CardDescription>{resource.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                {resource.category && <p className="text-sm text-muted-foreground">{resource.category}</p>}
                {resource.type === "PDF Download" && resource.pdfFile?.asset?.url && (
                  <Button asChild>
                    <a href={resource.pdfFile.asset.url} download target="_blank" rel="noopener noreferrer">
                      <Download className="mr-2 h-5 w-5" />
                      Download PDF
                    </a>
                  </Button>
                )}
                {resource.type === "Audio Message" && resource.audioFile?.asset?.url && (
                  <audio controls src={resource.audioFile.asset.url} className="w-full" />
                )}
                {resource.type === "YouTube Video" && resource.youtubeUrl && (
                  <div className="aspect-video overflow-hidden rounded-lg bg-gray-100">
                    <iframe
                      src={resource.youtubeUrl.replace("watch?v=", "embed/")}
                      title={resource.title}
                      className="h-full w-full"
                      allowFullScreen
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {resources.map((resource, index) => (
          <Card key={index} className="flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center">
                <resource.icon className="w-6 h-6 mr-2 text-primary" />
                {resource.title}
              </CardTitle>
              <CardDescription>{resource.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">{resource.content && <div>{resource.content}</div>}</CardContent>
            {resource.title === "Church Hymn Book" && (
              <CardFooter>
                <Button asChild variant="link" className="w-full">
                  <Link href="/resources/hymn-book" className="flex items-center">
                    <span>View Detailed Hymn Book Page</span>
                  </Link>
                </Button>
              </CardFooter>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}

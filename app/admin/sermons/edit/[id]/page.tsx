import { getSermonById } from "@/lib/supabase"
import SermonForm from "../../SermonForm"

export default async function EditSermonPage({ params }: { params: { id: string } }) {
  const sermon = await getSermonById(Number.parseInt(params.id))

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
      <h1 className="text-4xl font-bold mb-8">Edit Sermon</h1>
      <SermonForm sermon={sermon} isEditing />
    </div>
  )
}

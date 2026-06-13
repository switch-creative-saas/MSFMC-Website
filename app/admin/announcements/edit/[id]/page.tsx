import { supabase } from "@/lib/supabase"
import type { Announcement } from "@/lib/supabase-types"
import AnnouncementForm from "../../AnnouncementForm"
import { notFound } from "next/navigation"

export default async function EditAnnouncementPage({ params }: { params: { id: string } }) {
  const { data, error } = await supabase.from("announcements").select("*").eq("id", params.id).single()

  if (error || !data) {
    notFound()
  }

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
      <h1 className="text-4xl font-bold mb-8">Edit Announcement</h1>
      <AnnouncementForm announcement={data as Announcement} isEditing />
    </div>
  )
}

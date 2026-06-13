import { supabase } from "@/lib/supabase"
import type { TeamMember } from "@/lib/supabase-types"
import TeamMemberForm from "../../TeamMemberForm"
import { notFound } from "next/navigation"

export default async function EditTeamMemberPage({ params }: { params: { id: string } }) {
  const { data, error } = await supabase.from("team_members").select("*").eq("id", params.id).single()

  if (error || !data) {
    notFound()
  }

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
      <h1 className="text-4xl font-bold mb-8">Edit Team Member</h1>
      <TeamMemberForm teamMember={data as TeamMember} isEditing />
    </div>
  )
}

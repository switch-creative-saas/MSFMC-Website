import TeamMemberForm from "../TeamMemberForm"

export default function NewTeamMemberPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
      <h1 className="text-4xl font-bold mb-8">Add New Team Member</h1>
      <TeamMemberForm />
    </div>
  )
}

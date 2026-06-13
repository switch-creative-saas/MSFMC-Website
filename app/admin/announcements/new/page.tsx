import AnnouncementForm from "../AnnouncementForm"

export default function NewAnnouncementPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
      <h1 className="text-4xl font-bold mb-8">Create New Announcement</h1>
      <AnnouncementForm />
    </div>
  )
}

import { getEventById } from "@/lib/supabase"
import EventForm from "../../EventForm"

export default async function EditEventPage({ params }: { params: { id: string } }) {
  const event = await getEventById(Number.parseInt(params.id))

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
      <h1 className="text-4xl font-bold mb-8">Edit Event</h1>
      <EventForm event={event} isEditing />
    </div>
  )
}

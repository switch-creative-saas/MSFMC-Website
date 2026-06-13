"use server"

import { supabase } from "@/lib/supabase"
import { revalidatePath } from "next/cache"

export async function updateSermonLinks(
  sermonId: number,
  audioMackLink: string | null,
  googleDriveLink: string | null,
) {
  try {
    const { error } = await supabase
      .from("sermons")
      .update({
        audioMackLink,
        googleDriveLink,
        updated_at: new Date().toISOString(),
      })
      .eq("id", sermonId)

    if (error) throw error

    // Revalidate the sermons page to show updated data
    revalidatePath("/sermons")

    return { success: true, message: "Sermon links updated successfully" }
  } catch (error) {
    console.error("Error updating sermon links:", error)
    return { success: false, message: "Failed to update sermon links" }
  }
}

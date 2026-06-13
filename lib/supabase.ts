import { createClient } from "@supabase/supabase-js"
import type { Event, Sermon, Announcement, TeamMember } from "./supabase-types"

// Set Supabase credentials directly - use these as fallback
const supabaseUrl = "https://wkshjpqqxsrdyyhzipfg.supabase.co"
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indrc2hqcHFxeHNyZHl5aHppcGZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDI2OTY5MTcsImV4cCI6MjA1ODI3MjkxN30.hR108Rrbqg3FPu7zl-VGQHG0xbeSkl0c0d_kXAmzE7Q"

// Create the Supabase client with hardcoded values to ensure it works
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Events
export async function getEvents() {
  try {
    // First try to fetch from Supabase
    const { data, error } = await supabase.from("events").select("*").order("date", { ascending: true })

    if (error) {
      console.error("Supabase error fetching events:", error)
      // Return fallback data instead of an empty array
      return getFallbackEvents()
    }

    return data as Event[]
  } catch (error) {
    console.error("Error in getEvents:", error)
    // Return fallback data on any error
    return getFallbackEvents()
  }
}

// Add this new function to provide fallback event data when Supabase is unavailable
function getFallbackEvents(): Event[] {
  // Fallback data for events
  return [
    {
      id: 1,
      title: "Sunday Worship Service",
      description: "Join us for our weekly Sunday worship service.",
      date: new Date().toISOString().split("T")[0], // Today's date
      time: "9:00 AM",
      location: "Mountain of Solution Faith and Miracle Centre, Plot A50L, Dawaki Hill-side Estate",
      image_url:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/slide%201.jpg-E1mOUFPZ895QG1vxRxSMSWBzf4X7z0.jpeg",
      content:
        "<p>Our Sunday service is a time of powerful worship, anointed preaching, and divine encounters. Come expecting your miracle!</p>",
      is_featured: true,
      created_at: new Date().toISOString(),
    },
    {
      id: 2,
      title: "Deliverance and Testimony Service",
      description: "A special midweek service focused on deliverance and testimonies.",
      date: new Date(new Date().setDate(new Date().getDate() + 3)).toISOString().split("T")[0], // 3 days from now
      time: "9:00 AM",
      location: "Mountain of Solution Faith and Miracle Centre, Plot A50L, Dawaki Hill-side Estate",
      image_url:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/slide%202.jpg-NDRzAmCfFSynWM4lg2eFkdpPCEK7Q2.jpeg",
      content:
        "<p>Our Wednesday service is dedicated to deliverance prayers and sharing testimonies of God's faithfulness.</p>",
      is_featured: false,
      created_at: new Date().toISOString(),
    },
    {
      id: 3,
      title: "Prophetic and Counselling Service",
      description: "Receive prophetic direction and spiritual counselling.",
      date: new Date(new Date().setDate(new Date().getDate() + 5)).toISOString().split("T")[0], // 5 days from now
      time: "9:00 AM",
      location: "Mountain of Solution Faith and Miracle Centre, Plot A50L, Dawaki Hill-side Estate",
      image_url:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7th%20anniversary.jpg-jXDpKcoZDc5XdoD578d8HApC8Q5Qiw.jpeg",
      content:
        "<p>Our Friday service focuses on prophetic ministry and spiritual counselling to help you navigate life's challenges.</p>",
      is_featured: false,
      created_at: new Date().toISOString(),
    },
  ]
}

export async function getFeaturedEvent() {
  try {
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .eq("is_featured", true)
      .order("date", { ascending: true })
      .limit(1)
      .single()

    if (error && error.code !== "PGRST116") {
      console.error("Error fetching featured event:", error)
      // Return the first event from fallback data
      const fallbackEvents = getFallbackEvents()
      return fallbackEvents.find((event) => event.is_featured) || fallbackEvents[0]
    }
    return data as Event
  } catch (error) {
    console.error("Error in getFeaturedEvent:", error)
    // Return the first event from fallback data
    const fallbackEvents = getFallbackEvents()
    return fallbackEvents.find((event) => event.is_featured) || fallbackEvents[0]
  }
}

export async function getEventById(id: number) {
  try {
    const { data, error } = await supabase.from("events").select("*").eq("id", id).single()

    if (error) {
      console.error(`Error fetching event with id ${id}:`, error)
      // Return an event from fallback data with matching id, or the first one
      const fallbackEvents = getFallbackEvents()
      return fallbackEvents.find((event) => event.id === id) || fallbackEvents[0]
    }
    return data as Event
  } catch (error) {
    console.error(`Error in getEventById for id ${id}:`, error)
    // Return an event from fallback data with matching id, or the first one
    const fallbackEvents = getFallbackEvents()
    return fallbackEvents.find((event) => event.id === id) || fallbackEvents[0]
  }
}

// Gallery Images
export async function getGalleryImages(galleryId: string) {
  try {
    // Try to fetch from Supabase
    const { data, error } = await supabase
      .from("gallery_images")
      .select("*")
      .eq("gallery_id", galleryId)
      .order("created_at", { ascending: false })

    if (error) {
      console.error(`Error fetching gallery images for ${galleryId}:`, error)
      return null
    }

    return data
  } catch (error) {
    console.error(`Error in getGalleryImages for ${galleryId}:`, error)
    return null
  }
}

export async function addGalleryImage(galleryId: string, imageUrl: string, caption: string) {
  try {
    const { data, error } = await supabase.from("gallery_images").insert([
      {
        gallery_id: galleryId,
        url: imageUrl,
        caption: caption,
        created_at: new Date().toISOString(),
      },
    ])

    if (error) {
      console.error("Error adding gallery image:", error)
      return { success: false, error: error.message }
    }

    return { success: true, data }
  } catch (error) {
    console.error("Error in addGalleryImage:", error)
    return { success: false, error: "An unexpected error occurred" }
  }
}

export async function updateGalleryImage(id: number, caption: string) {
  try {
    const { data, error } = await supabase
      .from("gallery_images")
      .update({ caption, updated_at: new Date().toISOString() })
      .eq("id", id)

    if (error) {
      console.error(`Error updating gallery image ${id}:`, error)
      return { success: false, error: error.message }
    }

    return { success: true, data }
  } catch (error) {
    console.error(`Error in updateGalleryImage for ${id}:`, error)
    return { success: false, error: "An unexpected error occurred" }
  }
}

export async function deleteGalleryImage(id: number) {
  try {
    const { error } = await supabase.from("gallery_images").delete().eq("id", id)

    if (error) {
      console.error(`Error deleting gallery image ${id}:`, error)
      return { success: false, error: error.message }
    }

    return { success: true }
  } catch (error) {
    console.error(`Error in deleteGalleryImage for ${id}:`, error)
    return { success: false, error: "An unexpected error occurred" }
  }
}

// Sermons
export async function getSermons() {
  try {
    const { data, error } = await supabase.from("sermons").select("*").order("date", { ascending: false })

    if (error) {
      console.error("Error fetching sermons:", error)
      return []
    }
    return data as Sermon[]
  } catch (error) {
    console.error("Error in getSermons:", error)
    return []
  }
}

export async function getSermonById(id: number) {
  try {
    const { data, error } = await supabase.from("sermons").select("*").eq("id", id).single()

    if (error) {
      console.error(`Error fetching sermon with id ${id}:`, error)
      return null
    }
    return data as Sermon
  } catch (error) {
    console.error(`Error in getSermonById for id ${id}:`, error)
    return null
  }
}

// Announcements
export async function getActiveAnnouncements() {
  try {
    const { data, error } = await supabase
      .from("announcements")
      .select("*")
      .eq("is_active", true)
      .gt("expires_at", new Date().toISOString())
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching announcements:", error)
      return []
    }
    return data as Announcement[]
  } catch (error) {
    console.error("Error in getActiveAnnouncements:", error)
    return []
  }
}

// Team Members
export async function getTeamMembers() {
  try {
    const { data, error } = await supabase.from("team_members").select("*").order("name", { ascending: true })

    if (error) {
      console.error("Error fetching team members:", error)
      return []
    }
    return data as TeamMember[]
  } catch (error) {
    console.error("Error in getTeamMembers:", error)
    return []
  }
}

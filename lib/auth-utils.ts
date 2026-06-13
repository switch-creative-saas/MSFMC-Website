import { cookies } from "next/headers"
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs"
import { createClient } from "@supabase/supabase-js"

// Use the same direct URL and key approach as in lib/supabase.ts
const supabaseUrl = "https://xyzcompany.supabase.co"
const supabaseKey = "public-anon-key"

export async function isAdminUser() {
  try {
    // Use direct initialization instead of cookie-based approach
    // This avoids URL construction issues
    const supabase = createClient(supabaseUrl, supabaseKey)

    // Get the session from cookies if possible
    const cookieStore = cookies()
    const cookieSupabase = createServerComponentClient({
      cookies: () => cookieStore,
      options: {
        supabaseUrl,
        supabaseKey,
      },
    })

    const {
      data: { session },
    } = await cookieSupabase.auth.getSession()

    if (!session) return false

    // Get the user's email
    const email = session.user.email

    if (!email) return false

    // Check if the user is in the admin_users table
    const { data: adminUser } = await supabase.from("admin_users").select("*").eq("email", email).single()

    return !!adminUser
  } catch (error) {
    console.error("Error checking admin status:", error)
    // Return false on error to prevent unauthorized access
    return false
  }
}

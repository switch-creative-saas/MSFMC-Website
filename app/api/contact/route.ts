import { createClient } from "@supabase/supabase-js"
import { NextResponse } from "next/server"

// Hardcoded Supabase credentials to ensure it works
const supabaseUrl = "https://wkshjpqqxsrdyyhzipfg.supabase.co"
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indrc2hqcHFxeHNyZHl5aHppcGZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDI2OTY5MTcsImV4cCI6MjA1ODI3MjkxN30.hR108Rrbqg3FPu7zl-VGQHG0xbeSkl0c0d_kXAmzE7Q"

// Create the Supabase client with hardcoded values
const supabase = createClient(supabaseUrl, supabaseKey)

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json()

    // Validate input
    if (!name || !email || !message) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 })
    }

    const { data, error } = await supabase.from("contact_submissions").insert([{ name, email, message }]).select()

    if (error) {
      console.error("Supabase error:", error)
      return NextResponse.json({ success: false, error: "Failed to save submission" }, { status: 500 })
    }

    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error("Error processing contact submission:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}

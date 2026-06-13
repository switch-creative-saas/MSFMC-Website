import { cookies } from "next/headers"
import { NextResponse } from "next/server"

// In a real application, you would use a secure environment variable for this
// For this example, we'll hardcode it, but in production you should use a secret
// stored in environment variables
const ADMIN_PASSWORD = "MSFMC2025!"

export async function POST(request: Request) {
  try {
    const { password } = await request.json()

    // Check if the password is correct
    if (password === ADMIN_PASSWORD) {
      // Set a cookie to indicate that the user is authenticated
      // In a real application, you would use a more secure method like JWT
      const cookieStore = cookies()
      cookieStore.set("msfmc-admin-auth", "true", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 24, // 1 day
        path: "/",
      })

      return NextResponse.json({ success: true })
    }

    // If the password is incorrect, return an error
    return NextResponse.json({ success: false, error: "Invalid password" }, { status: 401 })
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ success: false, error: "An error occurred during login" }, { status: 500 })
  }
}

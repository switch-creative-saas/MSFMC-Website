import { NextResponse } from "next/server"

// In a real application, you would store this in a database or environment variable
let ADMIN_PASSWORD = "GoodGod2018"

export async function POST(request: Request) {
  try {
    const { currentPassword, newPassword } = await request.json()

    // Check if the current password is correct
    if (currentPassword !== ADMIN_PASSWORD) {
      return NextResponse.json({ success: false, error: "Current password is incorrect" }, { status: 401 })
    }

    // Update the password
    // In a real application, you would update this in a database
    ADMIN_PASSWORD = newPassword

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Change password error:", error)
    return NextResponse.json(
      { success: false, error: "An error occurred while changing the password" },
      { status: 500 },
    )
  }
}

import { NextResponse } from "next/server"

export async function GET() {
  try {
    // This is a simplified version that checks if your YouTube channel is live
    // In a production environment, you would use the YouTube API to check this

    // For demonstration purposes, we'll use a simple check
    // You can replace this with actual logic or even a manual override

    // Check if it's Sunday, Wednesday, or Friday during service hours
    const now = new Date()
    const day = now.getDay() // 0 = Sunday, 3 = Wednesday, 5 = Friday
    const hour = now.getHours()

    // If it's Sunday, Wednesday, or Friday between 9 AM and 12 PM, we're likely live
    const isServiceTime = (day === 0 || day === 3 || day === 5) && hour >= 9 && hour < 12

    // You can also add a manual override through an environment variable
    const manualOverride = process.env.FORCE_LIVESTREAM === "true"

    const isLive = isServiceTime || manualOverride

    return NextResponse.json({
      isLive,
      message: isLive ? "Service is currently live" : "No active livestream at this time",
    })
  } catch (error) {
    console.error("Error checking livestream status:", error)
    // Ensure we return a valid JSON response even on error
    return NextResponse.json(
      {
        isLive: false,
        error: "Could not check livestream status",
      },
      { status: 500 },
    )
  }
}

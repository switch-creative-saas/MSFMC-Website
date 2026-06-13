"use server"

export async function submitTestimony(formData: FormData) {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const phone = formData.get("phone") as string
  const testimony = formData.get("testimony") as string

  // Validate required fields
  if (!name || !email || !testimony) {
    return {
      success: false,
      error: "Please fill in all required fields (Name, Email, and Testimony)",
    }
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return {
      success: false,
      error: "Please enter a valid email address",
    }
  }

  try {
    // Create email content
    const emailSubject = `New Testimony from ${name}`
    const emailBody = `
New Testimony Received from Church Website

Name: ${name}
Email: ${email}
Phone: ${phone || "Not provided"}

Testimony:
${testimony}

---
Submitted on: ${new Date().toLocaleString()}
From: Mountain of Solution Faith and Miracle Center Website
    `.trim()

    // Create mailto URL
    const mailtoUrl = `mailto:mosmiraclcenter@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`

    // Return success with mailto link
    return {
      success: true,
      message: "Thank you for sharing your testimony! Your message is ready to be sent.",
      mailtoUrl: mailtoUrl,
      data: {
        name,
        email,
        phone,
        testimony,
        submittedAt: new Date().toISOString(),
      },
    }
  } catch (error) {
    console.error("Error processing testimony:", error)
    return {
      success: false,
      error: "An unexpected error occurred. Please try again.",
    }
  }
}

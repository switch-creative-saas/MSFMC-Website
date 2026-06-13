import { NextResponse } from "next/server"
import { searchKnowledgeBase } from "@/lib/church-knowledge-base"

// Check if OpenAI API key is available
const OPENAI_API_KEY = process.env.OPENAI_API_KEY

export async function POST(req: Request) {
  try {
    const { message } = await req.json()

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Valid message is required" }, { status: 400 })
    }

    // Use knowledge base for responses (works without API key)
    const knowledgeBaseResponse = searchKnowledgeBase(message)

    if (knowledgeBaseResponse) {
      return NextResponse.json({ response: knowledgeBaseResponse })
    }

    // If OpenAI API key is available, try AI response
    if (OPENAI_API_KEY) {
      try {
        const { generateText } = await import("ai")
        const { openai } = await import("@ai-sdk/openai")

        const SYSTEM_PROMPT = `You are a helpful assistant for Mountain of Solution Faith and Miracle Centre in Abuja, Nigeria. Provide warm, welcoming responses about the church.

CHURCH INFO:
- Name: Mountain of Solution Faith and Miracle Centre
- Founded: 2018 by Prophets Adenuga Twins
- Location: Plot A50L, Dawaki Hill-Side Estate, Opposite Gwarimpa Bus-Stop, Abuja
- Phone: +234-808-457-0486
- Email: mosmiraclecenter@gmail.com

SERVICE TIMES:
- Sunday: 9:00 AM - 12:00 PM
- Monday: 3:50 PM - 5:00 PM (Online)
- Wednesday: 9:00 AM - 12:00 PM
- Friday: 9:00 AM - 12:30 PM

Keep responses helpful, welcoming, and encourage visitors to attend services.`

        const { text } = await generateText({
          model: openai("gpt-3.5-turbo"),
          system: SYSTEM_PROMPT,
          prompt: `User question: "${message}"\n\nPlease provide a helpful response about the church.`,
          maxTokens: 300,
          temperature: 0.7,
        })

        return NextResponse.json({ response: text })
      } catch (aiError) {
        console.error("AI API error:", aiError)
        // Fall through to default response
      }
    }

    // Default responses for common questions when no specific match found
    const defaultResponses = getDefaultResponse(message)
    return NextResponse.json({ response: defaultResponses })
  } catch (error) {
    console.error("Chat API error:", error)
    return NextResponse.json({
      response:
        "Thank you for your question! I'm here to help. For immediate assistance, please contact us at +234-808-457-0486 or mosmiraclecenter@gmail.com. You can also visit us at Plot A50L, Dawaki Hill-Side Estate, Opposite Gwarimpa Bus-Stop, Abuja. God bless you!",
    })
  }
}

function getDefaultResponse(message: string): string {
  const lowerMessage = message.toLowerCase()

  // General greetings
  if (lowerMessage.includes("hello") || lowerMessage.includes("hi") || lowerMessage.includes("hey")) {
    return "Hello! Welcome to Mountain of Solution Faith and Miracle Centre. I'm here to help you learn about our church, services, and community. What would you like to know?"
  }

  // General church questions
  if (lowerMessage.includes("church") || lowerMessage.includes("about")) {
    return "Mountain of Solution Faith and Miracle Centre is a vibrant church founded in 2018 by Prophets Adenuga Twins. We're located in Abuja, Nigeria, and our mission is to win souls for Christ, ensure spiritual growth, and serve humanity. We'd love to have you visit us!"
  }

  // Help or general questions
  if (lowerMessage.includes("help") || lowerMessage.includes("assist") || lowerMessage.includes("?")) {
    return "I'm here to help you learn about Mountain of Solution Faith and Miracle Centre! You can ask me about:\n\n• Service times and schedules\n• Church location and directions\n• Our founders (Prophets Adenuga Twins)\n• Church beliefs and doctrines\n• How to contact us\n• Visiting information\n\nWhat would you like to know?"
  }

  // Default response
  return "Thank you for your question about Mountain of Solution Faith and Miracle Centre! While I'd love to help with more specific information, please feel free to contact us directly:\n\n📞 Phone: +234-808-457-0486\n📧 Email: mosmiraclecenter@gmail.com\n📍 Address: Plot A50L, Dawaki Hill-Side Estate, Opposite Gwarimpa Bus-Stop, Abuja\n\nOur team will be happy to assist you personally. God bless!"
}

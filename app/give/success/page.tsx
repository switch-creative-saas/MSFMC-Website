import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function PaymentSuccessPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-16 text-center">
      <h1 className="text-4xl font-bold mb-4">Thank You for Your Generosity!</h1>
      <p className="mb-8">Your payment has been successfully processed.</p>
      <Button asChild>
        <Link href="/">Return to Homepage</Link>
      </Button>
    </div>
  )
}

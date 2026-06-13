"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

interface GTpayButtonProps {
  amount: number
  email: string
  metadata: {
    name: string
    paymentType: string
  }
}

declare global {
  interface Window {
    GTPayObject: any
  }
}

export default function GTpayButton({ amount, email, metadata }: GTpayButtonProps) {
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Load the GTpay script
    const script = document.createElement("script")
    script.src = "https://gtweb.gtbank.com/GTPayService/api/v1/js/gtpay.min.js"
    script.async = true
    document.body.appendChild(script)

    return () => {
      document.body.removeChild(script)
    }
  }, [])

  const handlePayment = () => {
    setIsLoading(true)

    const gtpay = new window.GTPayObject({
      tranx_id: Date.now().toString(), // You should generate a unique transaction ID
      amount: amount * 100, // Convert to kobo
      customer: {
        email: email,
        name: metadata.name,
      },
      customization: {
        title: "Mountain of Solution Faith and Miracle Centre",
        description: `Payment for ${metadata.paymentType}`,
      },
      onClose: () => {
        setIsLoading(false)
        console.log("Payment closed")
      },
      callback: (response: any) => {
        setIsLoading(false)
        console.log("Payment callback", response)
        // Here you would typically send the response to your server to verify the transaction
      },
    })

    gtpay.openIframe()
  }

  return (
    <Button onClick={handlePayment} disabled={isLoading} className="w-full">
      {isLoading ? "Processing..." : `Pay ₦${amount.toFixed(2)}`}
    </Button>
  )
}

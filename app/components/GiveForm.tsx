"use client"

import type React from "react"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import GTpayButton from "./GTpayButton"

export default function GiveForm() {
  const [amount, setAmount] = useState("")
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [paymentType, setPaymentType] = useState("tithe")

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    // Form validation would go here
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Label htmlFor="amount">Amount (₦)</Label>
        <Input
          id="amount"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
          required
        />
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          required
        />
      </div>
      <div>
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          required
        />
      </div>
      <RadioGroup value={paymentType} onValueChange={setPaymentType}>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="tithe" id="tithe" />
          <Label htmlFor="tithe">Tithe</Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="offering" id="offering" />
          <Label htmlFor="offering">Offering</Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="churchDonations" id="churchDonations" />
          <Label htmlFor="churchDonations">Church Donations</Label>
        </div>
      </RadioGroup>

      <GTpayButton
        amount={Number.parseFloat(amount) || 0}
        email={email}
        metadata={{
          name: name,
          paymentType: paymentType,
        }}
      />
    </form>
  )
}

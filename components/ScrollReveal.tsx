"use client"

import type React from "react"
import { motion, useReducedMotion } from "framer-motion"

export default function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
}: {
  children: React.ReactNode
  delay?: number
  direction?: "up" | "left" | "right"
}) {
  const shouldReduceMotion = useReducedMotion()
  const variants = {
    up: { y: shouldReduceMotion ? 0 : 40, opacity: 0 },
    left: { x: shouldReduceMotion ? 0 : -40, opacity: 0 },
    right: { x: shouldReduceMotion ? 0 : 40, opacity: 0 },
  }

  return (
    <motion.div
      initial={variants[direction]}
      whileInView={{ x: 0, y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  )
}


import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "WiseWealth - AI-Powered Personal Finance Platform",
  description:
    "Track expenses, invest smart, and grow wealth with AI-driven recommendations. Automated expense tracking, goal-based planning, and expert guidance.",
  keywords: "personal finance, investment, wealth management, AI, budgeting, India",
  openGraph: {
    title: "WiseWealth - Track. Save. Invest. Grow.",
    description: "Your intelligent personal finance companion for building long-term wealth",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

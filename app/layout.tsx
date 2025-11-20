import type React from "react"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/layout/navbar"

const geistSans = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata = {
  title: "MangoNote AI",
  description: "AI-powered learning companion",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.className} ${geistMono.className} min-h-screen bg-gray-50/50`}>
        <Navbar />
        <main className="container mx-auto px-4 py-6 max-w-5xl">{children}</main>
      </body>
    </html>
  )
}

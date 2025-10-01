import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "Chirag Rathod | Full Stack Web Developer",
  description:
    "Portfolio of Chirag Rathod - Full Stack MERN Developer specializing in MongoDB, Express.js, React.js, and Node.js",
  keywords: ["Chirag Rathod", "Full Stack Developer", "MERN Stack", "Web Developer", "React", "Node.js"],
  authors: [{ name: "Chirag Rathod" }],
  generator: "v0.app",
  openGraph: {
    title: "Chirag Rathod | Full Stack Web Developer",
    description: "Portfolio of Chirag Rathod - Full Stack MERN Developer",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}

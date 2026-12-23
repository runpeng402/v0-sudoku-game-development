import type React from "react"
import "./globals.css"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { SiteFooter } from "@/components/site-footer"
import { SeoNavigation } from "@/components/seo-navigation"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sudokustudio.app"),
  title: "SudokuStudio: Free Online Sudoku with Hints",
  description: "Play free online Sudoku with hints, learn solving techniques, and print Sudoku puzzles with answers.",
  // Verify ownership without requesting ads on game, children’s or error pages.
  other: { "google-adsense-account": "ca-pub-3643336601680114" },
  applicationName: "SudokuStudio",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    siteName: "SudokuStudio",
    type: "website",
    locale: "en_US",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SeoNavigation />
        {children}
        <SiteFooter />
      </body>
    </html>
  )
}

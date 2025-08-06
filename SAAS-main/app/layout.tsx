import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/contexts/language-context"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Weltivation - Transform Your Digital Presence",
  description:
    "Professional web development, mobile apps, and digital solutions that drive growth and innovation for forward-thinking businesses.",
  keywords: "web development, mobile apps, digital solutions, software development, UI/UX design, consulting",
  authors: [{ name: "Weltivation Team" }],
  creator: "Weltivation",
  publisher: "Weltivation",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://weltivation.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Weltivation - Transform Your Digital Presence",
    description: "Professional web development, mobile apps, and digital solutions that drive growth and innovation.",
    url: "https://weltivation.com",
    siteName: "Weltivation",
    images: [
      {
        url: "/images/weltivation-logo.png",
        width: 1200,
        height: 630,
        alt: "Weltivation - Digital Solutions",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Weltivation - Transform Your Digital Presence",
    description: "Professional web development, mobile apps, and digital solutions that drive growth and innovation.",
    images: ["/images/weltivation-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#10b981" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange={false}>
          <LanguageProvider>
            <div className="relative min-h-screen">
              {children}
              <Toaster />
            </div>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

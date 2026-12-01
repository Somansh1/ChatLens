import type React from "react"
import type { Metadata } from "next"
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google"
import "./globals.css"
import { faq } from "@/lib/faq"

const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" })
const heavy = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-heavy" })

const title = "ChatLens: WhatsApp chat analyzer that stays on your device"
const description =
  "Drop in a WhatsApp, Instagram or Messenger export and see who texts more, when you talk, and what you say most. Nothing leaves your browser."

// Icons and the share image are picked up from app/ by file name (icon.svg, favicon.ico,
// apple-icon.png, opengraph-image.png). metadataBase makes the share image URL absolute.
export const metadata: Metadata = {
  metadataBase: new URL("https://chatlens.somansh.in"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", siteName: "ChatLens" },
  twitter: { card: "summary_large_image", title, description },
}

// Structured data for search engines and AI answers. A JSON-LD block is data, not script, and the CSP allows it.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://chatlens.somansh.in/#website",
      url: "https://chatlens.somansh.in/",
      name: "ChatLens",
      description,
      inLanguage: "en",
      publisher: { "@id": "https://www.somansh.in/#person" },
    },
    {
      "@type": "WebApplication",
      "@id": "https://chatlens.somansh.in/#app",
      name: "ChatLens",
      url: "https://chatlens.somansh.in/",
      description,
      image: "https://chatlens.somansh.in/opengraph-image.png",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any (web browser)",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      isAccessibleForFree: true,
      featureList: [
        "WhatsApp chat analysis",
        "Instagram chat analysis",
        "Messenger chat analysis",
        "Message share per person",
        "Activity by hour",
        "Average response time",
        "Signature phrases and top emojis",
      ],
      author: { "@id": "https://www.somansh.in/#person" },
      isPartOf: { "@id": "https://chatlens.somansh.in/#website" },
    },
    {
      "@type": "Person",
      "@id": "https://www.somansh.in/#person",
      name: "Somansh Goel",
      url: "https://www.somansh.in/",
      sameAs: ["https://github.com/Somansh1"],
    },
    {
      "@type": "FAQPage",
      "@id": "https://chatlens.somansh.in/#faq",
      mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans antialiased ${body.variable} ${heavy.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  )
}

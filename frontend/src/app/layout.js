import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import ToastProvider from "@/components/common/ToastProvider";

// Official Google Font Playfair Display (exact font in the user's reference design)
const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://revorg-website.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "REVORG – Premium Corporate Gifting Solutions & Swag Hampers",
    template: "%s | REVORG",
  },
  description: "Thoughtfully curated corporate gifts, employee welcome kits and branded merchandise that bring people and brands closer. Pan-India Doorstep Delivery.",
  keywords: [
    "corporate gifting",
    "employee welcome kits",
    "branded merchandise",
    "executive gifts",
    "custom swag boxes",
    "promotional items",
    "REVORG",
    "B2B gifting",
  ],
  authors: [{ name: "REVORG Corporate Gifting" }],
  creator: "REVORG",
  publisher: "REVORG",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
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
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "REVORG Corporate Gifting",
    title: "REVORG – Premium Corporate Gifting Solutions & Custom Hampers",
    description: "Discover handcrafted corporate gifts, employee welcome boxes, and custom branded merchandise delivered seamlessly across India.",
    images: [
      {
        url: "/images/hero/hero-banner-main.jpg",
        width: 1200,
        height: 630,
        alt: "REVORG Corporate Gifting Showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "REVORG – Premium Corporate Gifting Solutions",
    description: "Curated corporate gifts, employee welcome kits and branded merchandise delivered across India.",
    images: ["/images/hero/hero-banner-main.jpg"],
    creator: "@revorg",
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    shortcut: ["/favicon.png"],
    apple: ["/favicon.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      "name": "REVORG",
      "url": siteUrl,
      "logo": `${siteUrl}/logos/revorg-logo-dark.png`,
      "description": "Leading corporate gifting, employee onboarding kits and branded swag provider in India.",
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": "+91-98765-43210",
          "contactType": "customer service",
          "areaServed": "IN",
          "availableLanguage": ["English", "Hindi"]
        }
      ],
      "sameAs": [
        "https://linkedin.com/company/revorg",
        "https://instagram.com/revorg"
      ]
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      "url": siteUrl,
      "name": "REVORG Corporate Gifting",
      "description": "Premium corporate gifts, employee welcome kits, and luxury hampers with Pan-India delivery.",
      "publisher": {
        "@id": `${siteUrl}/#organization`
      },
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": `${siteUrl}/products?search={search_term_string}`
        },
        "query-input": "required name=search_term_string"
      }
    }
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] font-sans antialiased selection:bg-[#0b351e] selection:text-[#faf6ee]">
        <ToastProvider />
        {children}
      </body>
    </html>
  );
}

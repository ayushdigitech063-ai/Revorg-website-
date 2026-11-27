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

export const metadata = {
  title: "REVORG – Premium Corporate Gifting Solutions",
  description: "Thoughtfully curated corporate gifts, employee welcome kits and branded merchandise that bring people and brands closer. Pan-India Delivery.",
  keywords: "corporate gifting, welcome kits, branded merchandise, executive gifts, hampers, REVORG",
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

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] font-sans antialiased selection:bg-[#0b351e] selection:text-[#faf6ee]">
        <ToastProvider />
        {children}
      </body>
    </html>
  );
}

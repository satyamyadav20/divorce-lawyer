import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#2563eb",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://delhidivorce.ai"), // Update with your real domain
  title: {
    default: "DelhiDivorce.ai | Top Divorce Lawyers in Delhi NCR & Supreme Court",
    template: "%s | DelhiDivorce.ai"
  },
  description: "Consult with senior advocates for Supreme Court, Delhi High Court & NCR District Courts. Specialized in Mutual Consent, NRI Divorce, and Alimony. Private ₹999 strategy call.",
  keywords: ["divorce lawyer delhi", "supreme court advocate", "mutual consent divorce delhi", "nri divorce india", "saket court divorce lawyer", "dwarka court advocate", "surajpur court divorce", "legal advice delhi"],
  authors: [{ name: "DelhiDivorce.ai Team" }],
  creator: "DelhiDivorce.ai",
  publisher: "DelhiDivorce.ai",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "DelhiDivorce.ai | Top Divorce Lawyers in Delhi NCR",
    description: "Expert legal guidance for Supreme Court, High Court and NCR District Courts. Fast-track your divorce with landmark SC precedents.",
    url: "https://delhidivorce.ai",
    siteName: "DelhiDivorce.ai",
    locale: "en_IN",
    type: "website",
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}

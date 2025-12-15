import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "AccountSyncSolutions | Professional Accounting & Financial Services",
    template: "%s | AccountSyncSolutions"
  },
  description: "Expert accounting services for businesses and individuals. Tax preparation, bookkeeping, audits, and financial advisory. Located in Finance City.",
  keywords: ["Accounting", "Tax Preparation", "Bookkeeping", "CFO Services", "Financial Audit", "Finance City Accountant"],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://cloudeaccounting.com",
    siteName: "AccountSyncSolutions",
    title: "AccountSyncSolutions | Professional Accounting Services",
    description: "Expert accounting services for businesses and individuals.",
    images: [
      {
        url: "/hero.png",
        width: 1200,
        height: 630,
        alt: "AccountSyncSolutions Team",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AccountSyncSolutions",
    description: "Expert accounting services for businesses and individuals.",
    images: ["/hero.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <JsonLd />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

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
    default: "New Humber House Cycle",
    template: "%s | New Humber House Cycle",
  },
  description:
    "New Humber House Cycle celebrates classic cycling heritage, timeless road bikes, and the enduring story behind the Humber name.",
  applicationName: "New Humber House Cycle",
  keywords: [
    "New Humber House Cycle",
    "Humber cycle",
    "heritage bicycles",
    "classic road bikes",
    "vintage cycling",
    "cycling history",
  ],
  authors: [{ name: "New Humber House Cycle" }],
  creator: "New Humber House Cycle",
  publisher: "New Humber House Cycle",
  category: "cycling",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "New Humber House Cycle",
    description:
      "Explore the story, style, and craftsmanship behind New Humber House Cycle.",
    siteName: "New Humber House Cycle",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "New Humber House Cycle",
    description:
      "Explore the story, style, and craftsmanship behind New Humber House Cycle.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full bg-stone-50 text-stone-900 antialiased">
        {children}
      </body>
    </html>
  );
}

import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import "./globals.css";
import { SocketInitializer } from "@/components/SocketInitializer";
import { Inter } from "next/font/google";
const inter = Inter({
  subsets: ["latin"], // required
  weight: ["400", "500", "700"], // optional: weights you need
  variable: "--font-inter", // optional: for Tailwind integration
});
export const metadata: Metadata = {
  title: "MusicGPT v6 Pro - AI Audio Generation",
  description:
    "Create stunning AI-generated music using the latest MusicGPT v6 Pro model. Generate unique compositions, beats, and soundscapes in seconds.",
  keywords: [
    "AI music",
    "music generation",
    "music creator",
    "AI audio",
    "MusicGPT",
  ],
  authors: [{ name: "MusicGPT" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://musicgpt.com",
    title: "MusicGPT v6 Pro - AI Audio Generation",
    description:
      "Create stunning AI-generated music using the latest MusicGPT v6 Pro model",
    siteName: "MusicGPT",
    images: [
      {
        url: "https://musicgpt.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "MusicGPT v6 Pro",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MusicGPT v6 Pro - AI Audio Generation",
    description:
      "Create stunning AI-generated music using the latest MusicGPT v6 Pro model",
    images: ["https://musicgpt.com/twitter-image.png"],
  },
  viewport: "width=device-width, initial-scale=1",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={`${inter.className} bg-[#0A0C0D]`}>
        <SocketInitializer />
        {children}
        <Analytics />
      </body>
    </html>
  );
}

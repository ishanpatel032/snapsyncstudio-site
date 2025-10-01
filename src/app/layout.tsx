import type { Metadata } from "next";
import { Geist, Geist_Mono, Poiret_One } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Add your brand font
const poiret = Poiret_One({
  variable: "--font-poiret",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Snap Sync Studio",
  description: "Clean, timeless photo & film. Kansas City • Chicago • Destination.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${poiret.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist, Fredoka, Caveat } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "The Messy Art House | Art Meets Play, Play Meets Art",
  description:
    "Creative art studio in Bangalore offering classes, camps, open studio sessions, and events for kids, tweens, and adults. Where art meets play and play meets art!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${fredoka.variable} ${caveat.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

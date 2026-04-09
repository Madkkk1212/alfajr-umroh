import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "AL FAJR UMROH | Perjalanan Suci Eksklusif & Terpercaya",
  description: "Travel Umroh & Haji terpercaya dengan pelayanan eksklusif, nyaman, dan sesuai sunnah. Wujudkan perjalanan suci Anda bersama AL FAJR UMROH.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}

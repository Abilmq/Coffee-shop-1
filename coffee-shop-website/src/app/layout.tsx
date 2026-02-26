import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kopi Nusantara — Secangkir Kopi, Sejuta Inspirasi",
  description:
    "Cafe modern dengan kopi specialty terbaik. Nikmati suasana cozy, menu variatif, dan pengalaman ngopi yang tak terlupakan.",
  keywords: ["cafe", "kopi", "coffee shop", "UMKM", "specialty coffee"],
  openGraph: {
    title: "Kopi Nusantara — Secangkir Kopi, Sejuta Inspirasi",
    description: "Cafe modern dengan kopi specialty terbaik di kota.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${outfit.variable} ${playfair.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}

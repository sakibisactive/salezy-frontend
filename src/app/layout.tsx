import type { Metadata } from "next";
import { Public_Sans, Audiowide, Bai_Jamjuree, Roboto, Inter } from "next/font/google";
import "./globals.css";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

const audiowide = Audiowide({
  variable: "--font-audiowide",
  weight: "400",
  subsets: ["latin"],
});

const baiJamjuree = Bai_Jamjuree({
  variable: "--font-bai-jamjuree",
  weight: ["400", "600"],
  subsets: ["latin"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  weight: "700",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Salezy — Electronics & Tech Essentials",
  description:
    "Your one-stop destination for cutting-edge electronics, smart devices, and high-performance tech essentials.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${publicSans.variable} ${audiowide.variable} ${baiJamjuree.variable} ${roboto.variable} ${inter.variable} overflow-x-hidden antialiased`}
    >
      <body className="min-w-0 overflow-x-hidden">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Public_Sans, Audiowide, Bai_Jamjuree, Roboto, Inter } from "next/font/google";
import "./globals.css";
import { getSiteConfig } from "@/lib/api/siteConfig";
import ToastContainer from "@/components/dynamic/ToastContainer";
import QuickViewModal from "@/components/dynamic/QuickViewModal";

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

export async function generateMetadata(): Promise<Metadata> {
  const config = await getSiteConfig();
  const iconUrl = config.logoIcon || "/icons/logo-white.svg";

  return {
    metadataBase: new URL(config.url),
    title: {
      default: config.name,
      template: `%s | ${config.name}`,
    },
    description: config.description,
    icons: {
      icon: [
        { url: iconUrl, type: "image/svg+xml" },
        { url: "/favicon.ico", sizes: "any" },
      ],
      shortcut: iconUrl,
      apple: iconUrl,
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${publicSans.variable} ${audiowide.variable} ${baiJamjuree.variable} ${roboto.variable} ${inter.variable} overflow-x-hidden antialiased`}
    >
      <body className="min-w-0 overflow-x-hidden">
        {children}
        <ToastContainer />
        <QuickViewModal />
      </body>
    </html>
  );
}

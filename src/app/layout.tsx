import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { ToastContainer } from "@/components/layout/ToastContainer";
import { WhatsAppFAB } from "@/components/layout/WhatsAppFAB";
import { STORE_CONFIG } from "@/config/store";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${STORE_CONFIG.brandName} | ${STORE_CONFIG.tagline}`,
  description: STORE_CONFIG.description,
  metadataBase: new URL(STORE_CONFIG.siteUrl),
  openGraph: {
    title: `${STORE_CONFIG.brandName} | ${STORE_CONFIG.tagline}`,
    description: STORE_CONFIG.description,
    siteName: STORE_CONFIG.brandName,
    locale: "en_GB",
    type: "website",
    images: ["/images/home/hero-banner.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#16201a] font-sans antialiased">
        <Header />
        <AnnouncementBar />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        <SearchOverlay />
        <ToastContainer />
        <WhatsAppFAB />
      </body>
    </html>
  );
}

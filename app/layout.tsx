import type { Metadata } from "next";
import { DM_Serif_Display, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dm-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-caveat",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover" as const,
};

export const metadata: Metadata = {
  title: {
    default: "UV Candles — Luxury in Every Flame | Handcrafted Candles",
    template: "%s | UV Candles",
  },
  description:
    "Discover UV Candles — handcrafted scented soy wax candles by Urvashi & Vani. Elegant decorative candles perfect for gifting & home decor. Shop Twin Heart Jar, Bloom Jar, Rose Teddy & more.",
  keywords: [
    "soy wax candles",
    "handcrafted candles",
    "scented candles",
    "decorative candles",
    "candle gifts",
    "UV Candles",
    "eco-friendly candles",
    "luxury candles",
    "premium candles India",
  ],
  openGraph: {
    title: "UV Candles — Luxury in Every Flame | Handcrafted Candles",
    description:
      "Discover UV Candles — handcrafted scented soy wax candles by Urvashi & Vani. Elegant decorative candles perfect for gifting & home decor.",
    siteName: "UV Candles",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "UV Candles — Luxury in Every Flame",
    description:
      "Handcrafted scented soy wax candles by Urvashi & Vani. Luxury in Every Flame.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSerif.variable} ${plusJakarta.variable} ${caveat.variable}`}>
      <body className="font-sans antialiased">
        <Navbar />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}

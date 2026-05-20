import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/lenis-provider";
import CustomCursor from "@/components/ui/custom-cursor";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "LUMIÈRE STUDIO | Modern Luxury Beauty Salon",
  description: "An ultra-premium modern beauty space focusing on elegant minimalism, refined luxury, and tailored personal care. Experience bespoke hair, skincare, and styling treatments in an architectural editorial sanctuary.",
  keywords: ["Lumiere Studio", "luxury beauty salon", "modern hair studio", "premium skincare", "bespoke styling", "minimalist spa"],
  authors: [{ name: "Lumière Studio Team" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-alabaster text-charcoal font-sans selection:bg-charcoal selection:text-alabaster">
        <LenisProvider>
          <CustomCursor />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}

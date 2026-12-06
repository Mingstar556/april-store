import { Suspense } from "react";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { BagProvider } from "@/context/BagContext";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "April — Men's Tailored House",
  description:
    "Minimalist men's formalwear: architectural suits, midnight tuxedos, Como silk ties, and box-calf loafers.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "April",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} antialiased`}
    >
      <body className="min-h-screen bg-white text-[#0A0A0A] flex flex-col">
        <BagProvider>
          <SmoothScroll>
            <Suspense fallback={null}>
              <Navbar />
            </Suspense>
            <CartDrawer />
            <main className="flex-1">{children}</main>
            <Footer />
          </SmoothScroll>
        </BagProvider>
      </body>
    </html>
  );
}

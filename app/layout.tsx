import type { Metadata } from "next";
import { Suspense } from "react";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import NavigationLoader from "./components/NavigationLoader";
import FloatingButton from "./components/FloatingButton";
import WhatsAppButton from "./components/WhatsAppButton";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aromea — Elegant Perfumes",
  description: "Discover refined fragrances. Share the love with Aromea.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${sourceSans.variable} font-sans antialiased flex flex-col min-h-screen bg-[var(--background)] text-[var(--foreground)]`}
      >
        <NavigationLoader />
        <Header />
        <main className="flex-1">
          <Suspense fallback={<Loader fullPage />}>
            {children}
          </Suspense>
        </main>
        <Footer />
        <FloatingButton />
        <WhatsAppButton />
      </body>
    </html>
  );
}

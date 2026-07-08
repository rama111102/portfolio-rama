import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/effects/SmoothScroll";
import CustomCursor from "@/components/effects/CustomCursor";
import ScrollProgress from "@/components/effects/ScrollProgress";
import ParticleBackground from "@/components/effects/ParticleBackground";
import FloatingElements from "@/components/effects/FloatingElements";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Alex Rivera — Multidisciplinary Creative & AI Architect",
  description:
    "Premium portfolio showcasing creative technology, AI architecture, and award-winning digital experiences.",
  keywords: ["portfolio", "creative technologist", "AI architect", "design", "development"],
  openGraph: {
    title: "Alex Rivera — Creative Technologist",
    description: "Engineering digital ecosystems that blend craftsmanship with intelligence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable}`}>
      <body className="antialiased">
        <SmoothScroll>
          <div className="noise-overlay" aria-hidden="true" />
          <ScrollProgress />
          <CustomCursor />
          <ParticleBackground />
          <FloatingElements />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}

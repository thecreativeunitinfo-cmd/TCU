import type { Metadata } from "next";
import { Anton, Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";
import { SITE_URL, siteConfig } from "@/content/site";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { FirstVisitLoader } from "@/components/FirstVisitLoader";
import { JsonLd } from "@/components/JsonLd";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { MotionProvider } from "@/components/MotionProvider";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${siteConfig.name} — ${siteConfig.positioning}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: `${siteConfig.tagline} Creative, brand management, digital marketing, and production studio in Chhatrapati Sambhajinagar (Aurangabad), Pune, Mumbai, and Nashik.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${manrope.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-screen bg-bg font-sans text-ink antialiased">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-stack-yellow focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:uppercase focus:text-black"
          >
            Skip to main content
          </a>

          <FirstVisitLoader />
          <Nav />

          <main id="main-content">{children}</main>

          <Footer />
          <WhatsAppFab />
          <JsonLd />
          <AnalyticsScripts />
        </MotionProvider>
      </body>
    </html>
  );
}

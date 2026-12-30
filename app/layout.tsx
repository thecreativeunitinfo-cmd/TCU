import type { Metadata, Viewport } from "next";
import { Anton, Montserrat } from "next/font/google";
import "./globals.css";
import { SITE_URL, siteConfig } from "@/content/site";
import { CORE_SEO_KEYWORDS } from "@/lib/seo";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ClientChrome } from "@/components/ClientChrome";
import { JsonLd } from "@/components/JsonLd";
import { MotionProvider } from "@/components/MotionProvider";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const montserrat = Montserrat({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

export const viewport: Viewport = {
  themeColor: "#00112c",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${siteConfig.name} — ${siteConfig.positioning}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: `${siteConfig.tagline} Creative, brand management, digital marketing, and production agency in Sambhajinagar, Pune, Mumbai, Nashik, Jalgaon, and Buldhana.`,
  keywords: CORE_SEO_KEYWORDS,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Brand, Content & Digital Marketing Agency`,
    description: `${siteConfig.tagline} Creative, brand management, digital marketing, and production agency in Sambhajinagar, Pune, Mumbai, Nashik, Jalgaon, and Buldhana.`,
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        secureUrl: `${SITE_URL}/opengraph-image`,
        type: "image/png",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Brand, Content & Digital Marketing Agency`,
    description: `${siteConfig.tagline} Creative, brand management, digital marketing, and production agency in Sambhajinagar, Pune, Mumbai, Nashik, Jalgaon, and Buldhana.`,
    images: [`${SITE_URL}/opengraph-image`],
  },
  authors: [
    { name: siteConfig.founder.name, url: SITE_URL },
    {
      name: siteConfig.developer.name,
      url: siteConfig.developer.portfolioUrl,
    },
  ],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "Creative & Digital Marketing Agency",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    telephone: false,
  },
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
};

const FIRST_VISIT_PRELOAD_SCRIPT = `(function(){try{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;if(sessionStorage.getItem("tcu_first_visit_seen"))return;sessionStorage.setItem("tcu_first_visit_seen","1");var d=document.documentElement;d.classList.add("tcu-loading");window.setTimeout(function(){d.classList.remove("tcu-loading")},2200);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${anton.variable} ${montserrat.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: FIRST_VISIT_PRELOAD_SCRIPT }}
        />
      </head>
      <body className="min-h-screen bg-bg font-sans text-ink antialiased">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:uppercase focus:text-lime"
          >
            Skip to main content
          </a>

          <Nav />

          <main id="main-content">{children}</main>

          <Footer />
          <ClientChrome />
          <JsonLd />
        </MotionProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { site, activeLocations, locationPath } from "@/lib/site";
import { Header } from "@/components/Header";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/Footer";
import { MobileCallBar } from "@/components/MobileCallBar";
import { PromoBanner } from "@/components/PromoBanner";
import { RevealObserver } from "@/components/RevealObserver";
import { Analytics } from "@/components/Analytics";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

/** Re-render hourly so date-driven bits (promo banner) switch on their own. */
export const revalidate = 3600;

/** Site-wide defaults only. Every page sets its own title, description and canonical. */
export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: site.name,
  applicationName: site.name,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#1F3322",
  width: "device-width",
  initialScale: 1,
};

const headScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('promo-dismissed'))d.classList.add('promo-dismissed')}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const nav = [
    { href: "/services", label: "Services" },
    ...activeLocations().map((l) => ({ href: locationPath(l), label: l.city })),
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];
  return (
    <html lang="en-CA" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-forest"
        >
          Skip to content
        </a>
        <PromoBanner />
        <Header logo={<Logo />} nav={nav} />
        <main id="main">{children}</main>
        <Footer />
        <MobileCallBar />
        <RevealObserver />
        <Analytics id={site.analytics.ga4Id} />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import Script from "next/script";
import { Inter, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://buidly.com"),
  title: "Buidly — Your next app, built to last, shipped in weeks.",
  description:
    "Senior engineering studio. Web, mobile, SaaS, AI, Web3. 25+ products shipped, $100M+ in critical infrastructure, zero security incidents.",
  openGraph: {
    title: "Buidly — Built to last. Shipped in weeks.",
    description:
      "Senior engineering studio. 25+ products shipped, $100M+ in critical infrastructure, zero security incidents.",
    url: "https://buidly.com",
    siteName: "Buidly",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buidly — Built to last. Shipped in weeks.",
    description:
      "Senior engineering studio. 25+ products shipped, $100M+ in critical infrastructure, zero security incidents.",
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Buidly",
  url: "https://buidly.com",
  logo: "https://buidly.com/assets/logos/buidly_mark.svg",
  description:
    "Senior engineering studio building web, mobile, SaaS, AI, and Web3 products. 25+ products shipped since 2020.",
  foundingDate: "2020",
  email: "hello@buidly.com",
  sameAs: [
    "https://www.linkedin.com/company/buidly",
    "https://x.com/buidly_",
  ],
  address: [
    { "@type": "PostalAddress", addressLocality: "Bucharest", addressCountry: "RO" },
    { "@type": "PostalAddress", addressLocality: "Lisbon", addressCountry: "PT" },
  ],
};

const DEFAULT_ACCENT = "#0b80ef";
const DEFAULT_DENSITY = "default";
const DEFAULT_PATTERN = "on";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
      style={{ ["--accent" as string]: DEFAULT_ACCENT }}
    >
      <body data-density={DEFAULT_DENSITY} data-pattern={DEFAULT_PATTERN}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        {/* Expose tweak defaults for the Tweaks panel (no DOM mutation here — avoids hydration mismatch) */}
        <Script id="tweak-defaults" strategy="beforeInteractive">
          {`window.__TWEAK_DEFAULTS = { accent: 'blue', density: 'default', pattern: true };`}
        </Script>
        {children}
        <Analytics />
      </body>
    </html>
  );
}

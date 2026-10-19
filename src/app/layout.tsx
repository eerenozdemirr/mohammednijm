import React from "react";
import type { Metadata } from "next";
import {
  Geist_Mono,
  Playfair_Display,
  Lora,
  EB_Garamond,
  Merriweather,
  Libre_Baskerville,
  Inter,
  Source_Sans_3,
} from "next/font/google";
import "../styles/globals.css";
import "../styles/navbar.css";
import "../styles/hero.css";
import "../styles/admin.css";
import "../styles/research.css";
import "../styles/cv.css";
import "../styles/contact.css";
import "../styles/visitor-counter.css";
import VisitorCounter from "@/components/VisitorCounter";
import { SettingsProvider } from "@/components/SettingsProvider";
import { getSettings } from "@/lib/settings";
import { DEFAULT_SHARE_IMAGE_URL, getFontCss } from "@/lib/settings-defaults";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Admin panelinden seçilebilen fontlar; preload kapalı olduğu için sadece kullanılan indirilir
const playfair = Playfair_Display({ subsets: ["latin"], display: "swap", preload: false, variable: "--font-playfair" });
const lora = Lora({ subsets: ["latin"], display: "swap", preload: false, variable: "--font-lora" });
const garamond = EB_Garamond({ subsets: ["latin"], display: "swap", preload: false, variable: "--font-garamond" });
const merriweather = Merriweather({ subsets: ["latin"], weight: ["400", "700"], display: "swap", preload: false, variable: "--font-merriweather" });
const baskerville = Libre_Baskerville({ subsets: ["latin"], weight: ["400", "700"], display: "swap", preload: false, variable: "--font-baskerville" });
const inter = Inter({ subsets: ["latin"], display: "swap", preload: false, variable: "--font-inter" });
const sourceSans = Source_Sans_3({ subsets: ["latin"], display: "swap", preload: false, variable: "--font-sourcesans" });

const SITE_URL = "https://www.mohammednijim.com";

// Ayarlar admin panelinden değişebildiği için sayfalar her istekte üretilir
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { siteName, siteDescription, photoUrl } = await getSettings();
  // Yüklenmiş foto varsa onu, yoksa küçültülmüş varsayılan fotoyu paylaşım görseli yap
  const image = photoUrl.startsWith("/api/photo") ? photoUrl : DEFAULT_SHARE_IMAGE_URL;

  return {
    metadataBase: new URL(SITE_URL),
    title: siteName,
    description: siteDescription,
    openGraph: {
      type: "website",
      url: "/",
      siteName,
      title: siteName,
      description: siteDescription,
      locale: "en_US",
      images: [{ url: image, alt: siteName }],
    },
    twitter: {
      card: "summary",
      title: siteName,
      description: siteDescription,
      images: [image],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSettings();

  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/png" sizes="32x32" href="/icon.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icon.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/icon.png" />
        <link rel="preload" href="/fonts/Cardo99s.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
      </head>
      <body
        className={`${geistMono.variable} ${playfair.variable} ${lora.variable} ${garamond.variable} ${merriweather.variable} ${baskerville.variable} ${inter.variable} ${sourceSans.variable} antialiased text-cardo`}
        style={{ "--site-font": getFontCss(settings.fontFamily) } as React.CSSProperties}
      >
        <SettingsProvider settings={settings}>
          {children}
        </SettingsProvider>
        <VisitorCounter />
      </body>
    </html>
  );
}

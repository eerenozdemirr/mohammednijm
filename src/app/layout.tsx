import React from "react";
import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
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

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Ayarlar admin panelinden değişebildiği için sayfalar her istekte üretilir
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { siteName } = await getSettings();
  return {
    title: siteName,
    description: `${siteName} kişisel web sitesi - Sosyoloji araştırmaları ve akademik çalışmaları`,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSettings();

  return (
    <html lang="tr">
      <head>
        <link rel="icon" type="image/png" sizes="32x32" href="/icon.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icon.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/icon.png" />
        <link rel="preload" href="/fonts/Cardo99s.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
      </head>
      <body
        className={`${geistMono.variable} antialiased text-cardo`}
      >
        <SettingsProvider settings={settings}>
          {children}
        </SettingsProvider>
        <VisitorCounter />
      </body>
    </html>
  );
}

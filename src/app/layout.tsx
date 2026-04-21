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

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MOHAMMED NIJIM",
  description: "Mohammed Nijim'in kişisel web sitesi - Sosyoloji araştırmaları ve akademik çalışmaları",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
        {children}
        <VisitorCounter />
      </body>
    </html>
  );
}

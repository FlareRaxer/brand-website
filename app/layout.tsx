import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from 'next/script';
import Navbar from "./components/Navbar";
import LanguageProvider from "./components/LanguageProvider";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Jonas Jensen — Flutter, Dart, Cybersecurity & AI",
  description:
    "Portfolio of Jonas Jensen, a Denmark-based developer building cross-platform Flutter & Dart apps backed by cybersecurity discipline and AI-assisted workflows.",
  icons: {
    icon: '/images/NewLogo.png',
  },
  openGraph: {
    title: "Jonas Jensen — Flutter, Dart, Cybersecurity & AI",
    description:
      "Production Flutter & Dart apps, IBM Backend Certified (100%), Google Cybersecurity Certificate (90%), and AI-assisted engineering.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-WNGCG8E8PE"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-WNGCG8E8PE');
            `,
          }}
        />
        <LanguageProvider>
          <Navbar />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}

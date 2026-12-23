import type { Metadata } from "next";
import { Hind } from "next/font/google";
import type { ReactNode } from "react";
import logo from "@/assets/images/logo.png";
import { Analytics } from "@/components/layout/Analytics";
import { BackToTop } from "@/components/layout/BackToTop";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { site } from "@/content/site";
import { structuredData } from "@/content/structured-data";
import "./globals.css";

const hind = Hind({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-hind",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  keywords: site.keywords,
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    images: [logo.src],
  },
  twitter: {
    title: site.title,
    description: site.description,
    images: [logo.src],
  },
  verification: { google: site.googleSiteVerification },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${hind.variable} scroll-pt-24 motion-safe:scroll-smooth`}
    >
      <body className="relative bg-white font-sans text-[17px] leading-[1.6] text-body antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <BackToTop />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <Analytics />
      </body>
    </html>
  );
}

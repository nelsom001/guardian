import Footer from "./components/js/footer/footer";
import Nav from "./components/js/nav/nav";
import Whatsapp from "./components/js/whatsapp/whatsapp";

import "./globals.css";
import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";

export const metadata: Metadata = {
  title: "Guardian Global Asset Recovery | Recover Stolen Digital Assets",
  description:
    "Guardian Global Asset Recovery helps victims of scams and fraud recover stolen digital assets. Trusted experts in asset tracing, scam investigation, and digital recovery services.",
  keywords: [
    "asset recovery",
    "digital asset recovery",
    "scam recovery",
    "fraud investigation",
    "crypto recovery",
    "Guardian Global Asset Recovery",
  ],
  authors: [{ name: "Guardian Global Asset Recovery" }],
  creator: "Guardian Global Asset Recovery",
  publisher: "Guardian Global Asset Recovery",
  openGraph: {
    title: "Guardian Global Asset Recovery",
    description:
      "Experts in recovering stolen digital assets and helping scam victims regain financial security.",
    url: "https://guardianglobalasset.cc",
    siteName: "Guardian Global Asset Recovery",
    images: [
      {
        url: "https://guardianglobalasset.cc/banner.png",
        width: 1200,
        height: 630,
        alt: "Guardian Global Asset Recovery",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Guardian Global Asset Recovery",
    description:
      "Recover stolen digital assets and fight back against scams with Guardian Global Asset Recovery.",
    images: ["https://guardianglobalasset.cc/banner.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const openSance = Open_Sans({
  subsets: ["latin"],
  variable: "--text",
  weight: ["400", "500", "600", "700", "300", "800"],
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${openSance.variable}`}>
      <body>
        <Nav />
        <Whatsapp />
        {children}
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { SITE_DOMAIN, getCanonicalUrl } from "../lib/site";
import "./globals.css";
import FloatingWhatsApp from "../components/FloatingWhatsApp";

const HOME_TITLE = "صيانة وتصليح شاشات التلفزيون وتركيب دش وكاميرات وIPTV";
const HOME_DESCRIPTION =
  "خدمات صيانة وتصليح شاشات LED وLCD وSmart وتركيب دش وضبط إشارة وتركيب كاميرات مراقبة وتفعيل اشتراكات IPTV بوضوح واحترافية وتواصل مباشر عبر واتساب.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_DOMAIN),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: getCanonicalUrl("/"),
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: getCanonicalUrl("/"),
    locale: "ar_EG",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-slate-950 text-white antialiased">
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}

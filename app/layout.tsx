import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import { SITE_DOMAIN, SITE_NAME, getCanonicalUrl } from "../lib/site";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const HOME_TITLE = "صيانة وتصليح شاشات التلفزيون وتركيب دش وكاميرات و IPTV";
const HOME_DESCRIPTION =
  "خدمات صيانة وتصليح شاشات LED و LCD و Smart وتركيب دش وضبط إشارة وتركيب كاميرات مراقبة وتفعيل اشتراكات IPTV بوضوح واحترافية وتواصل مباشر عبر واتساب.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_DOMAIN),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: {
    canonical: getCanonicalUrl("/"),
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: getCanonicalUrl("/"),
    siteName: SITE_NAME,
    locale: "ar_EG",
    type: "website",
    images: ["/hero-side.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#020617",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="min-h-screen bg-slate-950 font-sans text-white antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-sky-500 focus:px-4 focus:py-2 focus:font-bold focus:text-slate-950"
        >
          تخطي إلى المحتوى
        </a>

        {/* One shared background for every page (lives in the layout, so it
            keeps playing across navigations instead of reloading). */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster="/hero-side.webp"
            className="h-full w-full object-cover opacity-60 motion-reduce:hidden"
          >
            <source src="/hero-bg.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/60 to-slate-950/85" />
        </div>

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </div>

        <FloatingWhatsApp />
      </body>
    </html>
  );
}

import Link from "next/link";
import Navbar from "./Navbar";

const WHATSAPP_HREF = "#";

interface ServicePageLayoutProps {
  badge: string;
  title: string;
  intro: string;
  highlightsTitle: string;
  highlights: string[];
  detailsTitle: string;
  details: string[];
}

export default function ServicePageLayout({
  badge,
  title,
  intro,
  highlightsTitle,
  highlights,
  detailsTitle,
  details,
}: ServicePageLayoutProps) {
  return (
    <div dir="rtl" className="min-h-screen bg-slate-100 text-slate-900">
      <Navbar />

      <main>
        <section className="bg-slate-900 text-white">
          <div className="mx-auto max-w-5xl px-4 py-14 md:py-20">
            <Link
              href="/#services"
              className="mb-6 inline-block text-sm font-semibold text-sky-400 transition hover:text-sky-300 sm:text-base"
            >
              ← العودة إلى الصفحة الرئيسية والخدمات
            </Link>

            <div className="max-w-3xl space-y-5">
              <span className="inline-block rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-1.5 text-xs font-semibold text-sky-300 sm:text-sm">
                {badge}
              </span>

              <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
                {title}
              </h1>

              <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                {intro}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={WHATSAPP_HREF}
                  className="rounded-xl bg-emerald-500 px-6 py-3.5 text-base font-bold text-slate-950 transition hover:bg-emerald-400"
                >
                  تواصل عبر واتساب لطلب الخدمة
                </a>

                <Link
                  href="/"
                  className="rounded-xl border border-slate-700 bg-slate-800 px-6 py-3.5 text-base font-semibold text-white transition hover:bg-slate-700"
                >
                  الرئيسية
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14">
          <div className="mx-auto grid max-w-5xl gap-8 px-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="mb-4 text-2xl font-bold text-slate-900">
                {highlightsTitle}
              </h2>
              <ul className="space-y-3 text-base text-slate-700">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="font-bold text-sky-600">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="mb-4 text-2xl font-bold text-slate-900">
                {detailsTitle}
              </h2>
              <div className="space-y-3.5 text-base leading-relaxed text-slate-600">
                {details.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

import Link from "next/link";

const WHATSAPP_URL =
  "https://wa.me/201028974974?text=" +
  encodeURIComponent("مرحبًا، أرغب في الاستفسار عن خدماتكم.");

const PHONE_URL = "tel:+201024856600";

const AGENCY_URL = "https://uniquee-ws.com";

const SERVICE_LINKS = [
  { title: "تصليح شاشات", href: "/tv-repair" },
  { title: "تركيب دش", href: "/dish-installation" },
  { title: "تركيب كاميرات", href: "/cameras-installation" },
  { title: "اشتراكات IPTV", href: "/iptv-subscriptions" },
];

const LEGAL_LINKS = [
  { title: "سياسة الخصوصية", href: "/privacy-policy" },
  { title: "شروط الضمان والاستخدام", href: "/warranty-terms" },
  { title: "تواصل معنا", href: "/contact" },
];

export default function Footer() {
  return (
    <footer
      dir="rtl"
      className="border-t border-slate-800 bg-slate-950 text-slate-300"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3.5">
              <img
                src="/logo.jfif"
                alt="تصليح شاشات"
                className="h-14 w-14 rounded-xl border border-slate-700 bg-slate-100 object-contain p-1"
              />
              <div className="flex flex-col">
                <span className="text-lg font-extrabold text-white">
                  تصليح شاشات
                </span>
                <span className="text-xs text-slate-400">
                  صيانة • دش • كاميرات • IPTV
                </span>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
              خدمات متكاملة في تصليح شاشات التلفزيون، تركيب الدش وضبط الإشارة،
              تركيب كاميرات المراقبة، واشتراكات IPTV بأسلوب واضح وتواصل مباشر.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-extrabold text-white">خدماتنا</h3>
            <ul className="space-y-2.5 text-sm sm:text-base">
              <li>
                <Link
                  href="/"
                  className="text-slate-300 transition hover:text-sky-400"
                >
                  الصفحة الرئيسية
                </Link>
              </li>
              {SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition hover:text-sky-400"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-extrabold text-white">روابط مهمة</h3>
            <ul className="space-y-2.5 text-sm sm:text-base">
              {LEGAL_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition hover:text-sky-400"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-extrabold text-white">تواصل معنا</h3>
            <p className="text-sm text-slate-400 sm:text-base">
              يسعدنا استقبال استفساراتكم وحجز المواعيد عبر الهاتف أو واتساب:
            </p>

            <div className="space-y-3 pt-1">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-bold text-emerald-300 transition hover:bg-emerald-500/20 sm:text-base"
              >
                <span>واتساب مباشر</span>
                <span dir="ltr">01028974974</span>
              </a>

              <a
                href={PHONE_URL}
                className="flex items-center justify-between rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-3 text-sm font-bold text-sky-300 transition hover:bg-sky-500/20 sm:text-base"
              >
                <span>اتصال هاتفي</span>
                <span dir="ltr">01024856600</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 space-y-2.5 border-t border-slate-800/80 pt-6 text-center">
          <p className="text-sm font-medium text-slate-400 sm:text-base">
            شكرًا لزيارتكم موقعنا وثقتكم في خدماتنا — نسعد دائمًا بخدمتكم وتلبية
            احتياجاتكم بأعلى جودة.
          </p>
          <p className="text-xs text-slate-400 sm:text-sm">
            جميع الحقوق محفوظة لشركة{" "}
            <a
              href={AGENCY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-sky-400 underline-offset-4 transition hover:text-sky-300 hover:underline"
            >
              uniquee-ws.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

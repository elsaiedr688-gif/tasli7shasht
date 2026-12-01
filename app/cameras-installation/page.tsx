import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const WHATSAPP_CAMERAS_HREF =
  "https://wa.me/201028974974?text=" +
  encodeURIComponent(
    "مرحبًا، أرغب في الاستفسار عن خدمة تركيب كاميرات المراقبة.",
  );

const PHONE_HREF = "tel:+201024856600";

export default function CamerasInstallationPage() {
  return (
    <div dir="rtl" className="min-h-screen bg-slate-950 text-white">
      <div className="relative overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 h-full w-full object-cover opacity-65"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>

        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-slate-950/60"
        />

        <div className="relative z-10">
          <Navbar />

          <main className="mx-auto max-w-6xl space-y-12 px-4 py-12 md:space-y-16 md:py-16">
            <section className="rounded-3xl border border-white/15 bg-slate-900/75 p-6 shadow-2xl backdrop-blur-sm sm:p-8 md:p-10">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-7">
                  <span className="inline-block rounded-full border border-sky-400/30 bg-sky-500/15 px-4 py-1.5 text-xs font-bold text-sky-300 sm:text-sm">
                    • معاينة وتخطيط المواقع
                  </span>

                  <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                    تركيب كاميرات مراقبة بتوزيع مدروس يغطي أهم النقاط
                  </h1>

                  <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                    نجاح أي منظومة مراقبة يبدأ من اختيار أماكن الكاميرات قبل
                    تثبيتها. ندرس طبيعة المكان سواء كان شقة أو فيلا أو محلًا
                    تجاريًا أو مكتبًا لتحديد نقاط الدخول والممرات والواجهات التي
                    تحتاج إلى متابعة واضحة دون ترك مناطق عمياء غير مغطاة.
                  </p>

                  <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                    نراعي زاوية الرؤية والارتفاع المناسب والإضاءة المحيطة حتى
                    تكون الصورة واضحة ومفهومة في مختلف أوقات اليوم، مع شرح
                    خيارات التوزيع للعميل قبل التنفيذ بأسلوب مباشر وبسيط.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={WHATSAPP_CAMERAS_HREF}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl bg-emerald-500 px-5 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-400 sm:text-base"
                    >
                      اطلب معاينة عبر واتساب
                    </a>
                    <Link
                      href="/#services"
                      className="rounded-xl border border-white/15 bg-slate-950/70 px-5 py-3 text-sm font-bold text-slate-200 transition hover:border-sky-400/40 hover:text-sky-300 sm:text-base"
                    >
                      كل الخدمات
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-950/80 p-2">
                    <img
                      src="/camera-1.webp"
                      alt="معاينة وتخطيط مواقع تركيب كاميرات المراقبة"
                      className="h-64 w-full rounded-xl object-cover sm:h-72"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-white/15 bg-slate-900/75 p-6 shadow-2xl backdrop-blur-sm sm:p-8 md:p-10">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-7">
                  <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/15 px-4 py-1.5 text-xs font-bold text-emerald-300 sm:text-sm">
                    • التجهيز الداخلي والخارجي
                  </span>

                  <h2 className="text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                    تجهيز الكاميرات الداخلية والخارجية وتثبيتها بإحكام
                  </h2>

                  <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                    تختلف متطلبات التصوير داخل الغرف والممرات عن المساحات
                    المفتوحة والمداخل الخارجية المعرضة لتغير الضوء والعوامل
                    الجوية. نحرص على تثبيت كل كاميرا في قاعدة قوية ومتزنة مع ضبط
                    اتجاه العدسة بدقة لتغطية المساحة المستهدفة بأقل انحراف ممكن.
                  </p>

                  <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                    كما نضبط إعدادات الرؤية والوضوح بما يتناسب مع طبيعة كل موقع،
                    سواء كنت تراقب مدخل منزل أو منطقة استقبال أو نقطة بيع داخل
                    نشاط تجاري.
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-950/80 p-2">
                    <img
                      src="/camera-2.webp"
                      alt="تثبيت كاميرات المراقبة الداخلية والخارجية"
                      className="h-64 w-full rounded-xl object-cover sm:h-72"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-white/15 bg-slate-900/75 p-6 shadow-2xl backdrop-blur-sm sm:p-8 md:p-10">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-7">
                  <span className="inline-block rounded-full border border-sky-400/30 bg-sky-500/15 px-4 py-1.5 text-xs font-bold text-sky-300 sm:text-sm">
                    • الكابلات والتسجيل والتشغيل
                  </span>

                  <h2 className="text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                    تنظيم مسارات الكابلات وضبط التسجيل والمتابعة اليومية
                  </h2>

                  <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                    الأسلاك العشوائية لا تسيء فقط لشكل المكان، بل قد تتعرض للتلف
                    أو الفصل مع الوقت. لذلك نعتني بتمرير الكابلات وتأمين
                    التوصيلات بشكل نظيف ومنظم يحافظ على مظهر الحوائط والأسقف
                    ويسهل الصيانة المستقبلية.
                  </p>

                  <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                    وبعد ربط النظام والتأكد من التسجيل وضبط زاوية كل كاميرا،
                    نختبر التشغيل الكامل أمامك ونوضح لك أساسيات المتابعة
                    واستعراض التسجيلات بكل سهولة.
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-950/80 p-2">
                    <img
                      src="/camera-3.webp"
                      alt="تنظيم كابلات الكاميرات وتشغيل نظام التسجيل"
                      className="h-64 w-full rounded-xl object-cover sm:h-72"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-white/15 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-sm sm:p-8 md:p-10">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-7">
                  <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/15 px-4 py-1.5 text-xs font-bold text-emerald-300 sm:text-sm">
                    • تواصل مباشر وتنفيذ منظم
                  </span>

                  <h2 className="text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                    حلول مرنة للمنازل والمحلات وبدء الطلب في خطوات سريعة
                  </h2>

                  <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                    سواء كنت تجهز منظومة مراقبة جديدة لمنزل أو محل أو مكتب، أو
                    تحتاج إلى إعادة ضبط وتنظيم كاميرات قائمة، نوفر لك مسار تواصل
                    واضح يبدأ من معرفة نوع المكان وعدد الكاميرات التقريبي
                    والموعد المناسب لك.
                  </p>

                  <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                    تواصل معنا مباشرة عبر واتساب أو الهاتف لتوضيح احتياجك والبدء
                    في ترتيب الخطوات المناسبة بكل سلاسة.
                  </p>

                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <a
                      href={WHATSAPP_CAMERAS_HREF}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-400 sm:text-base"
                    >
                      تواصل عبر واتساب الآن
                    </a>

                    <a
                      href={PHONE_HREF}
                      className="rounded-xl border border-sky-400/40 bg-sky-500/15 px-5 py-3.5 text-sm font-bold text-sky-300 transition hover:bg-sky-500/25 sm:text-base"
                    >
                      اتصال: <span dir="ltr">01024856600</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-950/80 p-2">
                    <img
                      src="/camera-4.webp"
                      alt="أنظمة مراقبة للمنازل والمحلات التجارية"
                      className="h-64 w-full rounded-xl object-cover sm:h-72"
                    />
                  </div>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}

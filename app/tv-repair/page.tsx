"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const WHATSAPP_TV_HREF =
  "https://wa.me/201028974974?text=" +
  encodeURIComponent(
    "مرحبًا، أرغب في الاستفسار عن خدمة تصليح شاشات التلفزيون.",
  );

const PHONE_HREF = "tel:+201024856600";

const TV_REVIEWS = [
  {
    name: "حسن السيد",
    model: "شاشة سمارت 50 بوصة",
    quote:
      "الشاشة كانت بتطلع صوت من غير صورة، والتيم فحصها ووضّح لي السبب بدقة قبل أي خطوة، ورجعت تشتغل بصورة واضحة ومستقرة.",
  },
  {
    name: "مجدى كمال",
    model: "شاشة LED 43 بوصة",
    quote:
      "التعامل كان محترم جدًا والخطوات منظمة، ومفيش كلام مبهم، عرفت المشكلة فين وإيه الحل المناسب قبل التنفيذ.",
  },
  {
    name: "تامر نبيل",
    model: "شاشة LCD 32 بوصة",
    quote:
      "الجهاز كان فاصل باور تمامًا ومش بيستجيب، وبعد الفحص والصيانة رجع يشتغل بكفاءة والنتيجة كانت مرضية جدًا.",
  },
  {
    name: "علاء الدين",
    model: "شاشة سمارت 65 بوصة",
    quote:
      "الاهتمام بالتفاصيل والتوضيح الصريح فرق معايا جدًا، خصوصًا في شاشة بحجم كبير محتاجة حذر ودقة في التعامل.",
  },
  {
    name: "سامح فؤاد",
    model: "شاشة LED 55 بوصة",
    quote:
      "تواصل سريع على واتساب وتنظيم واضح من أول سؤال لحد استلام الشاشة، تجربة مريحة وتستحق الثقة.",
  },
];

const UNIQUE_TV_CARDS = [
  {
    image: "/tv-unique-1.webp",
    alt: "تشخيص دقيق لمشاكل شاشات التلفزيون قبل الإصلاح",
    badge: "وضوح قبل التنفيذ",
    title: "تحديد العطل بدقة ومصارحتك قبل البدء",
    description:
      "أول ما يهم أي عميل هو ألا يفاجأ بقرارات غير واضحة؛ نوضح طبيعة المشكلة والبدائل المتاحة والتكلفة المتوقعة قبل البدء في الصيانة الفعلية.",
  },
  {
    image: "/tv-unique-2.webp",
    alt: "تعامل حذر مع شاشات LED وLCD وSmart",
    badge: "حذر واحترافية",
    title: "تعامل دقيق يحافظ على سلامة الشاشة واللوحات",
    description:
      "شاشات التلفزيون حساسة وتحتاج إلى أدوات وخطوات مدروسة لتفادي أي ضرر إضافي، لذلك نولي عناية خاصة بكل مرحلة من مراحل الفحص والتركيب.",
  },
  {
    image: "/tv-unique-3.webp",
    alt: "تواصل مباشر ومتابعة سهلة عبر واتساب والهاتف",
    badge: "راحة وسرعة تواصل",
    title: "متابعة مباشرة وتجربة خالية من التعقيد",
    description:
      "نوفر قناة تواصل مباشرة وسريعة عبر واتساب والهاتف لتسهيل شرح العطل، إرسال صورة أو فيديو للمشكلة عند الحاجة، وتنسيق المواعيد بسهولة.",
  },
];

const COMMON_TV_FAULTS = [
  {
    title: "صوت بدون صورة",
    description:
      "سماع الصوت بشكل طبيعي مع بقاء الشاشة داكنة أو شبه مظلمة، وغالبًا يرتبط بمشاكل الإضاءة الخلفية أو دوائر تشغيلها.",
  },
  {
    title: "فصل الباور وعدم التشغيل",
    description:
      "عدم استجابة الشاشة عند الضغط على زر التشغيل أو انطفاء لمبة البيان أو عدم ثبات الطاقة في دائرة الباور.",
  },
  {
    title: "ضعف أو بهتان الإضاءة",
    description:
      "ظهور بقع معتمة أو تباين غير متوازن في الإضاءة عبر أجزاء مختلفة من الشاشة أثناء المشاهدة.",
  },
  {
    title: "مشاكل الصوت أو تشويشه",
    description:
      "انقطاع الصوت فجأة أو صدور صوت متقطع أو مشوش رغم وضوح الصورة على الشاشة.",
  },
  {
    title: "أعطال المداخل والتوصيل",
    description:
      "عدم قراءة بعض مداخل التوصيل أو ضعف استجابتها عند توصيل الرسيفر أو الأجهزة الخارجية.",
  },
  {
    title: "إعادة التشغيل أو التهنيج",
    description:
      "توقف الشاشة الذكية أو تكرار إعادة التشغيل بشكل غير طبيعي أثناء الاستخدام اليومي.",
  },
];

const TV_FAQ_ITEMS = [
  {
    question: "هل يمكن إصلاح الشاشة إذا كان فيها صوت بدون صورة؟",
    answer:
      "في كثير من الحالات نعم، حيث يكون العطل مرتبطًا بالإضاءة الخلفية أو دائرتها وليس باللوحة الرئيسية بالكامل، وبعد الفحص يتضح التشخيص الدقيق وحالة الجهاز ومدى ملاءمة الإصلاح.",
  },
  {
    question: "هل تصلحون مختلف أنواع الشاشات مثل LED وLCD وSmart؟",
    answer:
      "نعم، نستقبل مختلف فئات شاشات التلفزيون المنزلية والتجارية من LED وLCD وشاشات Smart، ويتم التعامل مع كل جهاز وفق تصميمه والعطل الظاهر عليه.",
  },
  {
    question: "هل يتم إبلاغي بتفاصيل المشكلة قبل بدء الإصلاح؟",
    answer:
      "بالتأكيد، نحرص على توضيح نتيجة الفحص وطبيعة العطل وما يلزمه من إجراء للعميل قبل البدء في التنفيذ الفعلي حتى يكون على دراية كاملة.",
  },
  {
    question: "ما المعلومات المفيدة التي أرسلها عند التواصل على واتساب؟",
    answer:
      "يفيد جدًا ذكر نوع الشاشة ومقاسها التقريبي ووصف مختصر للعطل (مثل فصل باور أو صوت بدون صورة أو مشكلة إضاءة)، وإذا أمكن إرسال مقطع قصير أو صورة توضح المشكلة.",
  },
  {
    question: "هل يغطي الضمان العطل الذي تم إصلاحه؟",
    answer:
      "تخضع خدمات الصيانة والقطع المستبدلة لضوابط الضمان الموضحة في صفحة شروط الضمان والاستخدام وفق طبيعة العطل والاتفاق عند التسليم، ولا يشمل سوء الاستخدام أو الكسر أو السوائل.",
  },
];

export default function TvRepairPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div dir="rtl" className="min-h-screen bg-slate-950 text-white">
      <style>{`
        @keyframes tvReviewMarquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(50%);
          }
        }
        .tv-reviews-track {
          display: flex;
          width: max-content;
          animation: tvReviewMarquee 28s linear infinite;
          will-change: transform;
        }
        .tv-reviews-track:hover {
          animation-play-state: paused;
        }
      `}</style>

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

          <main className="mx-auto max-w-6xl space-y-14 px-4 py-12 md:space-y-16 md:py-16">
            <section className="rounded-3xl border border-white/15 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-sm sm:p-8 md:p-10">
              <div className="max-w-4xl space-y-5">
                <span className="inline-block rounded-full border border-sky-400/30 bg-sky-500/15 px-4 py-1.5 text-xs font-bold text-sky-300 sm:text-sm">
                  • صيانة متخصصة وفريق عمل موثوق
                </span>

                <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
                  صيانة شاشات التلفزيون: تصليح LED وLCD وSmart وجميع الأعطال
                </h1>

                <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                  عندما يتعطل التلفزيون فجأة، يشعر العميل بالقلق من خطورة
                  المشكلة أو من تعامل غير دقيق قد يزيد الأمر سوءًا. فريق العمل
                  لدينا يبدأ من هذه النقطة تحديدًا؛ نعمل بهدوء ومنهجية واضحة
                  تعتمد على فحص الأعطال وتحديد مصدر الخلل بدقة قبل أي خطوة، مما
                  يمنحك اطمئنانًا حقيقيًا منذ لحظة التواصل الأولى.
                </p>

                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  يضم التيم فنيين معتادين على التعامل مع شاشات LED وLCD والشاشات
                  الذكية Smart بمختلف مقاساتها، مع حرص كامل على سلامة الجهاز
                  وتوضيح الصورة الكاملة لك حول العطل والحل المناسب بكل صراحة
                  وشفافية.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <a
                    href={WHATSAPP_TV_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-400 sm:text-base"
                  >
                    تواصل عبر واتساب لفحص الشاشة
                  </a>

                  <a
                    href={PHONE_HREF}
                    className="rounded-xl border border-sky-400/40 bg-sky-500/15 px-5 py-3.5 text-sm font-bold text-sky-300 transition hover:bg-sky-500/25 sm:text-base"
                  >
                    اتصال مباشر: <span dir="ltr">01024856600</span>
                  </a>

                  <Link
                    href="/#services"
                    className="rounded-xl border border-white/15 bg-slate-950/75 px-5 py-3.5 text-sm font-bold text-slate-200 transition hover:border-sky-400/40 hover:text-sky-300 sm:text-base"
                  >
                    كل الخدمات
                  </Link>
                </div>
              </div>
            </section>

            <section className="overflow-hidden rounded-3xl border border-white/15 bg-slate-900/80 py-8 shadow-2xl backdrop-blur-sm sm:py-10">
              <div className="mx-auto mb-7 max-w-6xl px-6 sm:px-8 md:px-10">
                <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/15 px-4 py-1.5 text-xs font-bold text-emerald-300 sm:text-sm">
                  • آراء العملاء
                </span>
                <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                  تجارب عملائنا في صيانة الشاشات
                </h2>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  خمسة آراء تعكس تجربة العملاء في وضوح الفحص وحسن التعامل
                  واستقرار التشغيل
                </p>
              </div>

              <div className="tv-reviews-track gap-5 px-4">
                {[...TV_REVIEWS, ...TV_REVIEWS].map((review, index) => (
                  <article
                    key={`${review.name}-${index}`}
                    className="flex w-72 shrink-0 flex-col justify-between rounded-2xl border border-white/15 bg-slate-950/85 p-5 shadow-lg sm:w-80"
                  >
                    <p className="text-sm leading-relaxed text-slate-200">
                      “{review.quote}”
                    </p>
                    <div className="mt-4 border-t border-white/10 pt-3">
                      <div className="text-sm font-extrabold text-white">
                        {review.name}
                      </div>
                      <div className="text-xs font-semibold text-sky-400">
                        {review.model}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-white/15 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-sm sm:p-8 md:p-10">
              <div className="mb-10 max-w-3xl space-y-3">
                <span className="inline-block rounded-full border border-sky-400/30 bg-sky-500/15 px-4 py-1.5 text-xs font-bold text-sky-300 sm:text-sm">
                  • ما يميزنا عن غيرنا
                </span>
                <h2 className="text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                  مميزات يبحث عنها العميل بالفعل عند صيانة شاشته
                </h2>
              </div>

              <div className="grid items-stretch gap-7 pt-3 md:grid-cols-3">
                {UNIQUE_TV_CARDS.map((card) => (
                  <article
                    key={card.title}
                    className="flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-slate-950/85 shadow-xl transition-all duration-300 ease-out hover:z-20 hover:-translate-y-4 hover:scale-[1.03] hover:border-sky-400/70 hover:shadow-2xl hover:shadow-sky-500/15"
                  >
                    <div>
                      <div className="overflow-hidden border-b border-white/10">
                        <img
                          src={card.image}
                          alt={card.alt}
                          className="h-48 w-full object-cover"
                        />
                      </div>

                      <div className="space-y-3 p-6">
                        <span className="inline-block rounded-lg bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
                          {card.badge}
                        </span>
                        <h3 className="text-lg font-extrabold text-white">
                          {card.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-slate-300">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-white/15 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-sm sm:p-8 md:p-10">
              <div className="mb-8 max-w-3xl space-y-3">
                <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/15 px-4 py-1.5 text-xs font-bold text-emerald-300 sm:text-sm">
                  • أشهر أعطال شاشات التلفزيون
                </span>
                <h2 className="text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                  أبرز الأعطال الشائعة التي نواجهها في الشاشات
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {COMMON_TV_FAULTS.map((fault, idx) => (
                  <div
                    key={fault.title}
                    className="flex aspect-auto flex-col justify-between rounded-2xl border border-white/15 bg-slate-950/85 p-6 transition hover:border-sky-400/50 sm:min-h-[210px]"
                  >
                    <div className="space-y-3">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 text-xs font-extrabold text-sky-300">
                        0{idx + 1}
                      </span>
                      <h3 className="text-lg font-extrabold text-white">
                        {fault.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-300">
                        {fault.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-white/15 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-sm sm:p-8 md:p-10">
              <div className="mb-8 max-w-3xl space-y-3">
                <span className="inline-block rounded-full border border-sky-400/30 bg-sky-500/15 px-4 py-1.5 text-xs font-bold text-sky-300 sm:text-sm">
                  • أسئلة شائعة
                </span>
                <h2 className="text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                  الأسئلة الشائعة
                </h2>
                <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                  اضغط على أي سؤال لفتح أو إغلاق القائمة المنسدلة
                </p>
              </div>

              <div className="space-y-3.5">
                {TV_FAQ_ITEMS.map((item, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div
                      key={item.question}
                      className="overflow-hidden rounded-2xl border border-white/15 bg-slate-950/85"
                    >
                      <button
                        type="button"
                        onClick={() => toggleFaq(index)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-right text-base font-extrabold text-white transition hover:bg-slate-900/70 sm:px-6 sm:text-lg"
                      >
                        <span>{item.question}</span>
                        <span className="shrink-0 rounded-lg border border-sky-400/30 bg-sky-500/15 px-2.5 py-1 text-xs font-extrabold text-sky-300">
                          {isOpen ? "▲" : "▼"}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="border-t border-white/10 bg-slate-950/60 px-5 py-4 text-sm leading-relaxed text-slate-200 sm:px-6 sm:text-base">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-400/30 bg-slate-950/90 p-5">
                <p className="text-sm font-bold text-slate-200 sm:text-base"></p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={WHATSAPP_TV_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-400"
                  >
                    واتساب: <span dir="ltr">01028974974</span>
                  </a>
                  <a
                    href={PHONE_HREF}
                    className="rounded-xl border border-sky-400/40 bg-sky-500/15 px-4 py-2.5 text-sm font-bold text-sky-300 transition hover:bg-sky-500/25"
                  >
                    هاتف: <span dir="ltr">01024856600</span>
                  </a>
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

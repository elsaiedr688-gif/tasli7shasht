import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const WHATSAPP_DISH_HREF =
  "https://wa.me/201028974974?text=" +
  encodeURIComponent(
    "مرحبًا، أرغب في الاستفسار عن خدمة تركيب الدش وضبط الإشارة.",
  );

const PHONE_HREF = "tel:+201024856600";

const MARKET_STRENGTH_CARDS = [
  {
    number: "01",
    title: "خبرة عملية في مختلف أنظمة الدش",
    description:
      "نتعامل بكفاءة مع أطباق الدش بمختلف مقاساتها، والأنظمة الفردية والمركزية، وضبط الأقمار الصناعية والرسيفرات الحديثة والقديمة بدقة تضمن استقرار القنوات وجودة الصورة.",
  },
  {
    number: "02",
    title: "معالجة جذرية لمشاكل الإشارة والتقطيع",
    description:
      "لا نكتفي بتعديل سريع مؤقت، بل نبحث عن السبب الحقيقي وراء ضعف الإشارة أو انقطاعها سواء كان ميلًا في الطبق، أو تلفًا في العدسة والكابل، أو عدم إحكام التثبيت في مواجهة الرياح والعوامل الجوية.",
  },
  {
    number: "03",
    title: "التزام بالتفاصيل وسرعة في الإنجاز",
    description:
      "نحرص على ترتيب القنوات وتنظيم الأسلاك وتأمين نقاط التثبيت بعناية، مع خطوات واضحة للتواصل والمتابعة تمنح العميل راحة بال وتجربة خدمة منظمة من البداية للنهاية.",
  },
];

const SHOWCASE_IMAGES = [
  {
    src: "/dish-1.webp",
    alt: "تثبيت طبق الدش وضبط زاوية الالتقاط بدقة",
    caption: "تثبيت متين وضبط إشارة",
  },
  {
    src: "/dish-2.webp",
    alt: "فحص كابلات الدش والعدسات وتقليل التقطيع",
    caption: "توصيلات محكمة وكابلات منظمة",
  },
  {
    src: "/dish-3.webp",
    alt: "برمجة الرسيفر وترتيب القنوات بوضوح",
    caption: "برمجة وترتيب سهل للقنوات",
  },
];

const DISH_REVIEWS = [
  {
    name: "طارق إبراهيم",
    area: "تركيب طبق وضبط إشارة",
    comment:
      "كان عندنا تقطيع مستمر في القنوات مع أي نسمة هواء، وبعد إعادة تثبيت الطبق وضبط الإشارة بدقة بقت الصورة ثابتة وممتازة، والترتيب كان منظم جدًا.",
  },
  {
    name: "هاني منصور",
    area: "صيانة كابلات وبرمجة رسيفر",
    comment:
      "المشكلة كانت في توصيل الكابل وتوزيع الإشارة على أكتر من غرفة، وتم حلها بهدوء ووضوح من غير لف ودوران، والقنوات اتبرمجت وتنظمت بشكل مريح.",
  },
  {
    name: "وليد سعيد",
    area: "تركيب دش منزلي جديد",
    comment:
      "من أول تواصل على واتساب لحد ما خلص التركيب والتجربة على الشاشة، كل حاجة كانت واضحة والاهتمام بالتفاصيل الصغيرة باين في التثبيت وتنظيم السلك.",
  },
  {
    name: "عمرو عادل",
    area: "ضبط أقمار وتثبيت قاعدة",
    comment:
      "القاعدة القديمة كانت مريحة وبتأثر على الإشارة، تم تأمين التثبيت وضبط الزوايا كويس جدًا، والنتيجة فرقت بوضوح في ثبات الإشارة وسهولة المشاهدة.",
  },
];

const WHY_HOME_DISH_POINTS = [
  {
    title: "مشاهدة مستقرة دون الاعتماد على سرعة الإنترنت",
    description:
      "النظام الفضائي عبر الدش يعمل بكفاءة مباشرة عبر الأقمار الصناعية دون أن يتأثر ببطء باقة الإنترنت أو الضغط المنزلي على الشبكة في أوقات الذروة.",
  },
  {
    title: "وضوح القنوات وتنوع المحتوى للأسرة",
    description:
      "يوفر الدش وصولًا مباشرًا لمجموعة واسعة من القنوات الإخبارية والرياضية والترفيهية والعائلية بجودة صورة وصوت مناسبة لمشاهدة مريحة لجميع أفراد الأسرة.",
  },
  {
    title: "مرونة التوزيع على أكثر من غرفة أو شاشة",
    description:
      "يمكن تخطيط التوصيلات والتوزيع الداخلي بسهولة ليناسب غرفة المعيشة أو الغرف المختلفة داخل المنزل مع الحفاظ على استقرار الإشارة وسهولة التحكم.",
  },
  {
    title: "تكلفة تشغيل واضحة واعتمادية طويلة المدى",
    description:
      "بعد التركيب السليم وتأمين التثبيت واستخدام كابلات وقطع مناسبة، يصبح النظام عمليًا واقتصاديًا على المدى الطويل مع صيانة بسيطة عند الحاجة.",
  },
];

export default function DishInstallationPage() {
  return (
    <div dir="rtl" className="min-h-screen bg-slate-950 text-white">
      <style>{`
        @keyframes dishSpinFloat {
          0% {
            transform: rotateY(0deg) translateY(0px);
          }
          25% {
            transform: rotateY(14deg) translateY(-5px);
          }
          50% {
            transform: rotateY(0deg) translateY(0px);
          }
          75% {
            transform: rotateY(-14deg) translateY(5px);
          }
          100% {
            transform: rotateY(0deg) translateY(0px);
          }
        }
        .dish-spin-card {
          transform-style: preserve-3d;
          animation: dishSpinFloat 6.5s ease-in-out infinite;
        }
        .dish-spin-card:hover {
          animation-play-state: paused;
          transform: scale(1.03);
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
            <section className="space-y-8">
              <div className="max-w-3xl space-y-3">
                <span className="inline-block rounded-full border border-sky-400/30 bg-sky-500/15 px-4 py-1.5 text-xs font-bold text-sky-300 backdrop-blur-sm sm:text-sm">
                  • قوتنا في سوق العمل
                </span>
                <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
                  تركيب دش وضبط إشارة يعتمد على الخبرة والدقة في التنفيذ
                </h1>
                <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                  في سوق تركيب الدش وصيانة الإشارة، الفارق الحقيقي لا يكون في
                  مجرد تركيب الطبق، بل في دقة الضبط وثبات الإشارة وجودة التفاصيل
                  التي تمنع المشاكل المتكررة. هذه الركائز الثلاث توضح قوتنا
                  العملية:
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                {MARKET_STRENGTH_CARDS.map((card) => (
                  <article
                    key={card.number}
                    className="flex flex-col justify-between rounded-3xl border border-white/15 bg-slate-900/80 p-6 shadow-xl backdrop-blur-sm transition hover:border-sky-400/50 sm:p-7"
                  >
                    <div className="space-y-4">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-500/15 text-base font-extrabold text-sky-300">
                        {card.number}
                      </span>
                      <h2 className="text-xl font-extrabold text-white">
                        {card.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                        {card.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-white/15 bg-slate-900/75 p-6 shadow-2xl backdrop-blur-sm sm:p-8 md:p-10">
              <div className="grid items-center gap-10 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-5">
                  <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/15 px-4 py-1.5 text-xs font-bold text-emerald-300 sm:text-sm">
                    • ما يميزنا عن غيرنا
                  </span>

                  <h2 className="text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                    لماذا نختلف عن غيرنا في خدمات الدش وضبط الإشارة؟
                  </h2>

                  <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                    كثير من مشاكل الدش تعود إلى التثبيت السريع غير المحكم أو
                    إهمال فحص الكابل والعدسة أو ترك الأسلاك مكشوفة ومشدودة. ما
                    يميزنا هو أننا نتعامل مع كل تركيب أو صيانة كمنظومة متكاملة
                    تحتاج إلى توازن بين قوة الإشارة وأمان التثبيت وسهولة
                    الاستخدام اليومي.
                  </p>

                  <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                    نوضح للعميل حالة الطبق والإشارة بوضوح، ونرتب القنوات بشكل
                    عملي ومريح، ونحرص على تسليم الخدمة جاهزة للتشغيل الفوري دون
                    تعقيد.
                  </p>
                </div>

                <div
                  style={{ perspective: "1100px" }}
                  className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7"
                >
                  {SHOWCASE_IMAGES.map((img) => (
                    <div
                      key={img.src}
                      className="dish-spin-card overflow-hidden rounded-2xl border border-white/15 bg-slate-950/85 p-2 shadow-xl transition duration-300"
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="h-44 w-full rounded-xl object-cover sm:h-52"
                      />
                      <p className="mt-2.5 px-1 text-center text-xs font-bold text-sky-300">
                        {img.caption}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-white/15 bg-slate-900/75 p-6 shadow-2xl backdrop-blur-sm sm:p-8 md:p-10">
              <div className="mb-8 max-w-3xl space-y-3">
                <span className="inline-block rounded-full border border-sky-400/30 bg-sky-500/15 px-4 py-1.5 text-xs font-bold text-sky-300 sm:text-sm">
                  • آراء العملاء في مجال الدش
                </span>
                <h2 className="text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                  تجارب وآراء عملائنا بعد التركيب وضبط الإشارة
                </h2>
                <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                  آراء مرتبة توضح انطباع العملاء عن ثبات الإشارة، دقة التثبيت،
                  وسهولة التعامل في خدمات الدش:
                </p>
              </div>

              <div className="flex flex-col space-y-4">
                {DISH_REVIEWS.map((review, idx) => (
                  <article
                    key={review.name}
                    className="rounded-2xl border border-white/10 bg-slate-950/75 p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 text-xs font-extrabold text-sky-300">
                          0{idx + 1}
                        </span>
                        <h3 className="text-base font-extrabold text-white sm:text-lg">
                          {review.name}
                        </h3>
                      </div>
                      <span className="rounded-lg bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
                        {review.area}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                      “{review.comment}”
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-white/15 bg-slate-900/75 p-6 shadow-2xl backdrop-blur-sm sm:p-8 md:p-10">
              <div className="mb-8 max-w-3xl space-y-3">
                <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/15 px-4 py-1.5 text-xs font-bold text-emerald-300 sm:text-sm">
                  • ليه تركب دش في بيتك؟
                </span>
                <h2 className="text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                  فوائد عملية تجعل تركيب الدش اختيارًا عمليًا لمنزلك
                </h2>
                <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                  وجود طبق دش مضبوط ومثبت جيدًا في المنزل يمنحك تجربة مشاهدة
                  مستقرة ومريحة بعيدًا عن التقطيع أو الاعتماد الكامل على الشبكة،
                  ومن أبرز الأسباب التي تجعله خيارًا مناسبًا:
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {WHY_HOME_DISH_POINTS.map((point) => (
                  <div
                    key={point.title}
                    className="rounded-2xl border border-white/10 bg-slate-950/75 p-5 sm:p-6"
                  >
                    <h3 className="text-lg font-extrabold text-sky-300">
                      {point.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {point.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-emerald-400/30 bg-slate-950/85 p-7 shadow-2xl backdrop-blur-sm sm:p-10 md:p-12">
              <div className="max-w-3xl space-y-5">
                <span className="inline-block rounded-full border border-emerald-400/40 bg-emerald-500/15 px-4 py-1.5 text-xs font-bold text-emerald-300 sm:text-sm">
                  • تواصل مباشر وحجز سريع
                </span>

                <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                  الإشارة بتقطع أو محتاج تركب دش جديد وتظبط قنواتك؟ كلمنا دلوقتي
                </h2>

                <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                  ابعتلنا رسالة مباشرة على واتساب وقولنا إيه اللي محتاجه — سواء
                  تركيب طبق جديد، ضبط إشارة وتثبيت الطبق، فحص الكابلات، أو برمجة
                  وتنظيم الرسيفر — وهنرتب معاك الخطوات بسرعة ووضوح.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={WHATSAPP_DISH_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-emerald-500 px-7 py-4 text-base font-extrabold text-slate-950 shadow-lg transition hover:bg-emerald-400"
                  >
                    تواصل عبر واتساب: <span dir="ltr">01028974974</span>
                  </a>

                  <a
                    href={PHONE_HREF}
                    className="rounded-xl border border-sky-400/40 bg-sky-500/15 px-6 py-4 text-base font-bold text-sky-300 transition hover:bg-sky-500/25"
                  >
                    اتصال هاتفي: <span dir="ltr">01024856600</span>
                  </a>

                  <Link
                    href="/"
                    className="rounded-xl border border-white/15 bg-slate-900 px-5 py-4 text-sm font-bold text-slate-200 transition hover:border-sky-400/40 hover:text-sky-300 sm:text-base"
                  >
                    العودة للرئيسية
                  </Link>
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

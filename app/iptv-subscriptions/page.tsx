import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const WHATSAPP_IPTV_HREF =
  "https://wa.me/201028974974?text=" +
  encodeURIComponent(
    "مرحبًا، أرغب في الاستفسار عن اشتراكات IPTV والتفعيل أو التجديد.",
  );

const PHONE_HREF = "tel:+201024856600";

const IPTV_BENEFITS = [
  {
    title: "سهولة الوصول وتنوع المحتوى",
    description:
      "تتيح اشتراكات IPTV تنظيم القنوات والمحتوى في قوائم واضحة يسهل التنقل بينها والوصول إلى ما تبحث عنه بسرعة دون الحاجة لتبديل كابلات أو أجهزة معقدة.",
  },
  {
    title: "ملاءمة للشاشات الذكية والأجهزة المتوافقة",
    description:
      "يمكن تشغيل الخدمة على شاشات سمارت أو أجهزة البث والتشغيل المتوافقة مع التطبيقات الداعمة لـ IPTV، مما يجعل الاستخدام اليومي مريحًا ومرنًا.",
  },
  {
    title: "تجربة مشاهدة منظمة للأسرة والمنزل",
    description:
      "تساعد القوائم المرتبة والفئات الواضحة أفراد الأسرة على اختيار المحتوى المناسب بسهولة، سواء للمتابعة اليومية أو في أوقات الإجازات والمناسبات.",
  },
  {
    title: "مرونة التفعيل والمتابعة والتجديد",
    description:
      "يمكن ترتيب التفعيل أو المتابعة أو التجديد بوضوح عبر التواصل المباشر مع توضيح خطوات التشغيل البسيطة لضمان استمرار الاستخدام دون إرباك.",
  },
];

const UNIQUE_CIRCULAR_CARDS = [
  {
    badge: "01",
    title: "شرح واضح قبل التفعيل",
    description:
      "نوضح للعميل طريقة التشغيل ومتطلبات الاتصال والتوافق قبل البدء، حتى يعرف بالضبط كيف سيستخدم الاشتراك على جهازه دون أي لبس.",
  },
  {
    badge: "02",
    title: "سرعة في الترتيب والمساعدة",
    description:
      "نحرص على تسهيل خطوات الإعداد الأولى والرد المباشر على الاستفسارات عبر واتساب لتوفير وقت العميل وجعل التجربة سلسة من أول لحظة.",
  },
  {
    badge: "03",
    title: "اهتمام بالاستقرار وسهولة الاستخدام",
    description:
      "نركز على واجهة وتنظيم عمليين يساعدان العميل على التنقل بين القنوات والمحتوى بوضوح، مع متابعة مريحة عند التجديد أو الاستفسار.",
  },
];

const IPTV_REVIEWS = [
  {
    name: "كريم أشرف",
    device: "شاشة سمارت منزلية",
    quote:
      "الإعداد كان سهل جدًا والخطوات مشروحة بوضوح، وقدرت أشغل الخدمة على الشاشة وأتنقل بين القنوات بسهولة من أول يوم.",
  },
  {
    name: "شريف طارق",
    device: "اشتراك عائلي",
    quote:
      "التواصل على واتساب كان سريع ومحترم، والتنظيم واضح ومريح في الاستخدام اليومي، وكل ما احتجت استفسار لقيت رد عملي ومباشر.",
  },
  {
    name: "مصطفى جمال",
    device: "متابعة وتجديد",
    quote:
      "تجربة منظمة من البداية، وضّحوا لي التفاصيل قبل التفعيل وساعدوني في ضبط التشغيل بشكل بسيط من غير تعقيد.",
  },
  {
    name: "رامي حسين",
    device: "مشاهدة منزلية",
    quote:
      "مناسب جدًا للاستخدام اليومي في البيت، والقوائم مرتبة والوصول للمحتوى سريع ومباشر.",
  },
];

const IPTV_FAQS = [
  {
    question: "ما معنى IPTV وكيف يختلف عن البث التقليدي؟",
    answer:
      "IPTV هو أسلوب لنقل القنوات والمحتوى التلفزيوني عبر شبكة الإنترنت بدلاً من الاعتماد على الإشارة الفضائية التقليدية عبر طبق الدش، ويعتمد على تطبيقات وأجهزة متوافقة تعمل بالإنترنت.",
  },
  {
    question: "ما الذي أحتاجه لتشغيل اشتراك IPTV؟",
    answer:
      "تحتاج إلى اتصال إنترنت مستقر ومناسب وجهاز متوافق مثل شاشة ذكية أو رسيفر أو جهاز بث يدعم تشغيل تطبيقات IPTV، بالإضافة إلى بيانات الاشتراك المفعّلة.",
  },
  {
    question: "هل يؤثر الإنترنت على جودة وثبات البث؟",
    answer:
      "نعم، لأن الخدمة تعتمد على الإنترنت بشكل أساسي، فإن سرعة الاتصال واستقرار الشبكة المنزلية يلعبان دورًا مهمًا في سلاسة التحميل واستقرار المشاهدة.",
  },
  {
    question: "كيف يمكنني طلب اشتراك جديد أو تجديد اشتراك حالي؟",
    answer:
      "يمكنك التواصل معنا مباشرة عبر زر واتساب على الرقم 01028974974 وتوضيح ما إذا كنت ترغب في اشتراك جديد أو تجديد، مع ذكر نوع الجهاز المستخدم لديك لترتيب الخطوات بسرعة.",
  },
];

export default function IptvSubscriptionsPage() {
  return (
    <div dir="rtl" className="min-h-screen bg-slate-950 text-white">
      <style>{`
        @keyframes iptvCircularOrbit {
          0% {
            transform: rotate(0deg) translateX(10px) rotate(0deg);
          }
          25% {
            transform: rotate(90deg) translateX(10px) rotate(-90deg);
          }
          50% {
            transform: rotate(180deg) translateX(10px) rotate(-180deg);
          }
          75% {
            transform: rotate(270deg) translateX(10px) rotate(-270deg);
          }
          100% {
            transform: rotate(360deg) translateX(10px) rotate(-360deg);
          }
        }
        .iptv-circular-card {
          animation: iptvCircularOrbit 9s linear infinite;
          will-change: transform;
        }
        .iptv-circular-card:hover {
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
              <div className="max-w-4xl space-y-4">
                <span className="inline-block rounded-full border border-sky-400/30 bg-sky-500/15 px-4 py-1.5 text-xs font-bold text-sky-300 sm:text-sm">
                  • ما هي اشتراكات IPTV؟
                </span>

                <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
                  اشتراكات IPTV
                </h1>

                <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                  اختصار IPTV يعني نقل وتقديم القنوات والمحتوى المرئي عبر شبكة
                  الإنترنت بدلاً من الاعتماد التقليدي على أطباق الاستقبال
                  الفضائي. ببساطة، بدل أن تصل الإشارة إلى جهازك عبر طبق دش مثبت
                  على السطح أو الشرفة، يتم تشغيل المحتوى عبر تطبيق أو خدمة
                  متوافقة متصلة بالإنترنت.
                </p>

                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  هذا الأسلوب يمنح المستخدم تجربة مرنة يعتمد فيها على سرعة
                  واستقرار الإنترنت لديه لتشغيل القنوات والمكتبات المتاحة داخل
                  واجهة منظمة وسهلة التصفح، سواء على شاشة ذكية أو جهاز تشغيل
                  داعم للخدمة، مع إمكانية التفعيل والمتابعة والتجديد بشكل مباشر.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <a
                    href={WHATSAPP_IPTV_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-400 sm:text-base"
                  >
                    استفسر عن الاشتراك عبر واتساب
                  </a>

                  <Link
                    href="/#services"
                    className="rounded-xl border border-white/15 bg-slate-950/75 px-5 py-3.5 text-sm font-bold text-slate-200 transition hover:border-sky-400/40 hover:text-sky-300 sm:text-base"
                  >
                    العودة للخدمات
                  </Link>
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-white/15 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-sm sm:p-8 md:p-10">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-7">
                  <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/15 px-4 py-1.5 text-xs font-bold text-emerald-300 sm:text-sm">
                    • إزاي الاشتراكات دي تقدر تفيدنا؟
                  </span>

                  <h2 className="text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                    كيف تفيدك اشتراكات IPTV في الاستخدام اليومي؟
                  </h2>

                  <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                    فائدة اشتراكات IPTV تظهر في جمع القنوات والمحتوى في مكان
                    واحد منظم وسهل الوصول، مع مرونة التشغيل والتنقل دون تعقيد في
                    التوصيلات الخارجية:
                  </p>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {IPTV_BENEFITS.map((benefit) => (
                      <div
                        key={benefit.title}
                        className="rounded-2xl border border-white/10 bg-slate-950/75 p-4"
                      >
                        <h3 className="text-base font-extrabold text-sky-300">
                          {benefit.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                          {benefit.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-950/85 p-2 shadow-xl">
                    <img
                      src="/iptv-benefit.webp"
                      alt="تشغيل اشتراكات IPTV على الشاشة الذكية"
                      className="h-72 w-full rounded-xl object-cover sm:h-80"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-white/15 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-sm sm:p-8 md:p-10">
              <div className="mb-10 max-w-3xl space-y-3">
                <span className="inline-block rounded-full border border-sky-400/30 bg-sky-500/15 px-4 py-1.5 text-xs font-bold text-sky-300 sm:text-sm">
                  • ما يميزنا عن غيرنا
                </span>
                <h2 className="text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                  ثلاث مزايا تميز تجربتك معنا في اشتراكات IPTV
                </h2>
                <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                  نحرص على أن تكون خطوات الاشتراك والتشغيل والمتابعة واضحة
                  ومريحة، وهذه أبرز ما يميزنا عن غيرنا:
                </p>
              </div>

              <div className="grid gap-6 py-3 md:grid-cols-3">
                {UNIQUE_CIRCULAR_CARDS.map((card) => (
                  <article
                    key={card.badge}
                    className="iptv-circular-card flex flex-col justify-between rounded-3xl border border-sky-400/25 bg-slate-950/85 p-6 shadow-xl"
                  >
                    <div className="space-y-3.5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/15 text-sm font-extrabold text-emerald-300">
                        {card.badge}
                      </span>
                      <h3 className="text-lg font-extrabold text-white sm:text-xl">
                        {card.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-300">
                        {card.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-white/15 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-sm sm:p-8 md:p-10">
              <div className="mb-8 max-w-3xl space-y-3">
                <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/15 px-4 py-1.5 text-xs font-bold text-emerald-300 sm:text-sm">
                  • آراء العملاء
                </span>
                <h2 className="text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                  ماذا يقول عملاؤنا عن تجربة اشتراكات IPTV؟
                </h2>
                <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                  انطباعات عملية من عملاء تعاملوا معنا في التفعيل والاستفسار
                  والتجديد:
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {IPTV_REVIEWS.map((review) => (
                  <article
                    key={review.name}
                    className="flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-950/80 p-5"
                  >
                    <p className="text-sm leading-relaxed text-slate-200">
                      “{review.quote}”
                    </p>
                    <div className="mt-4 border-t border-white/10 pt-3">
                      <div className="text-sm font-extrabold text-white">
                        {review.name}
                      </div>
                      <div className="text-xs font-semibold text-sky-400">
                        {review.device}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-white/15 bg-slate-900/75 p-6 shadow-2xl backdrop-blur-sm sm:p-8 md:p-10">
              <div className="mb-8 max-w-3xl space-y-3">
                <span className="inline-block rounded-full border border-sky-400/30 bg-sky-500/15 px-4 py-1.5 text-xs font-bold text-sky-300 sm:text-sm">
                  السكشن الخامس • أسئلة شائعة
                </span>
                <h2 className="text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                  الأسئلة الشائعة حول اشتراكات IPTV
                </h2>
                <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                  إجابات مختصرة وواضحة عن أكثر الأسئلة شيوعًا قبل الاشتراك أو
                  التجديد:
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {IPTV_FAQS.map((faq) => (
                  <article
                    key={faq.question}
                    className="group rounded-2xl border border-slate-700/90 bg-slate-950/95 p-6 text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-slate-950"
                  >
                    <h3 className="text-lg font-extrabold text-sky-300 transition-colors duration-300 group-hover:text-slate-950">
                      {faq.question}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300 transition-colors duration-300 group-hover:text-slate-800 sm:text-base">
                      {faq.answer}
                    </p>
                  </article>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-slate-950/80 p-5">
                <p className="text-sm font-bold text-slate-200 sm:text-base">
                  عندك استفسار إضافي أو عايز تبدأ التفعيل؟ تواصل معنا مباشرة:
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={WHATSAPP_IPTV_HREF}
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

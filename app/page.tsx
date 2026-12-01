import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const WHATSAPP_HREF =
  "https://wa.me/201028974974?text=" +
  encodeURIComponent("مرحبًا، أرغب في الاستفسار عن خدماتكم.");

const SERVICES = [
  {
    title: "تصليح شاشات",
    tag: "صيانة وفحص",
    href: "/tv-repair",
    description:
      "فحص دقيق ومعالجة أعطال الصورة، الإضاءة الخلفية، كارت الباور، والصوت لمختلف أنواع الشاشات الحديثة والقديمة بأسلوب واضح ومنظم.",
  },
  {
    title: "تركيب دش",
    tag: "إشارة وبرمجة",
    href: "/dish-installation",
    description:
      "تركيب أطباق الدش وتثبيتها بإحكام، ضبط الإشارة وتقليل التقطيع، وبرمجة الرسيفرات وتنظيم القنوات بكفاءة عالية.",
  },
  {
    title: "تركيب كاميرات",
    tag: "حماية ومراقبة",
    href: "/cameras-installation",
    description:
      "تجهيز وتركيب أنظمة كاميرات المراقبة الداخلية والخارجية للمنازل والمحلات والشركات مع ضبط زوايا الرؤية والمتابعة.",
  },
  {
    title: "اشتراكات IPTV",
    tag: "بث مستقر",
    href: "/iptv-subscriptions",
    description:
      "توفير وتفعيل وتجديد اشتراكات IPTV لتشغيل القنوات والمحتوى على الشاشات الذكية والأجهزة المتوافقة باستقرار وسهولة.",
  },
];

const ADVANTAGES = [
  {
    title: "تشخيص واضح قبل التنفيذ",
    description:
      "نبدأ بفحص العطل بدقة وتوضيح الصورة الكاملة للعميل حول المشكلة وخطوات الحل قبل البدء في أي إجراء، حتى يكون القرار مبنيًا على وضوح وثقة تامة.",
  },
  {
    title: "تعدد الخدمات في مكان واحد",
    description:
      "بدلًا من البحث عن أكثر من جهة لمتابعة الشاشة والدش والكاميرات واشتراكات IPTV، نوفر لك هذه الخدمات المتكاملة بتنسيق مرتب وسهل الوصول.",
  },
  {
    title: "اهتمام بالتفاصيل وجودة التنفيذ",
    description:
      "سواء كنا نتحدث عن تصليح شاشات أو ضبط إشارة طبق دش أو تمديد كابلات كاميرات مراقبة أو تفعيل اشتراك IPTV، نركز على التفاصيل الصغيرة التي تصنع فرقًا في الاستخدام اليومي.",
  },
  {
    title: "تواصل مباشر وسريع عبر واتساب",
    description:
      "نوفر مسار تواصل مباشر ومختصر عبر واتساب لتسهيل إرسال الاستفسارات، تحديد المواعيد، ومعرفة تفاصيل الخدمة دون نماذج معقدة أو انتظار طويل.",
  },
  {
    title: "ملاءمة للمنازل والأنشطة التجارية",
    description:
      "نراعي اختلاف احتياجات العملاء بين الاستخدام المنزلي اليومي وبين المحلات والمكاتب والمنشآت التي تحتاج إلى اعتمادية مستمرة وسرعة استجابة.",
  },
  {
    title: "تنظيم ووضوح في كل خطوة",
    description:
      "نحرص على أن تكون تجربة العميل منظمة من لحظة اختيار الخدمة المناسبة وحتى إتمام العمل أو التفعيل، مع إمكانية العودة للاستفسار في أي وقت.",
  },
];

const PORTFOLIO_ITEMS = [
  {
    category: "تصليح شاشات",
    title: "معالجة انقطاع الإضاءة الخلفية لشاشة سمارت 55 بوصة",
    summary:
      "كان الصوت يعمل بشكل طبيعي بينما الصورة شبه مختفية؛ تم فحص دائرة الإضاءة وتوضيح المشكلة للعميل وإعادة الشاشة للعمل بصورة واضحة ومستقرة.",
    href: "/tv-repair",
  },
  {
    category: "تركيب دش",
    title: "إعادة تثبيت طبق دش وضبط إشارة القنوات في منزل سكني",
    summary:
      "تم تأمين قاعدة الطبق ضد الرياح، وضبط زوايا الالتقاط بدقة لتقليل تقطيع الإشارة، وترتيب القنوات وبرمجة الرسيفر لتسهيل الاستخدام اليومي.",
    href: "/dish-installation",
  },
  {
    category: "تركيب كاميرات",
    title: "تجهيز منظومة كاميرات مراقبة داخلية وخارجية لمحل تجاري",
    summary:
      "تم اختيار زوايا تغطية تغطي المدخل ومنطقة العرض ومسار الكابلات بشكل منظم يحافظ على مظهر المكان ويوفر رؤية واضحة.",
    href: "/cameras-installation",
  },
  {
    category: "اشتراكات IPTV",
    title: "تفعيل وتهيئة اشتراك IPTV على شاشة ذكية",
    summary:
      "تم ضبط التطبيق والتشغيل على شاشة سمارت وتوضيح خطوات الاستخدام والتجديد للعميل ليحصل على تجربة مشاهدة سلسة دون تعقيد.",
    href: "/iptv-subscriptions",
  },
];

const CLIENT_REVIEWS = [
  {
    name: "أحمد محمود",
    service: "تصليح شاشات",
    quote:
      "الشاشة كانت فاصلة صورة تمامًا، وتم شرح المشكلة بوضوح قبل التنفيذ ورجعت تشتغل كويس جدًا. التعامل محترم والخطوات كانت منظمة.",
  },
  {
    name: "محمود عبد الله",
    service: "تركيب دش",
    quote:
      "الإشارة كانت بتقطع مع أقل هوا، وبعد ضبط الطبق وتثبيته كويس القنوات بقت مستقرة ومترتبة بشكل مريح جدًا.",
  },
  {
    name: "كريم سمير",
    service: "تركيب كاميرات",
    quote:
      "ركبنا كاميرات للمحل وتوزيع الزوايا كان عملي جدًا وتمديد الأسلاك مرتب من غير فوضى، والتواصل عبر واتساب كان سريع.",
  },
  {
    name: "إسلام حسن",
    service: "اشتراكات IPTV",
    quote:
      "التفعيل تم بسرعة وشرحوا لي طريقة التشغيل بسهولة، والتجربة عملية ومناسبة للاستخدام اليومي على الشاشة.",
  },
];

const FAQS = [
  {
    question: "ما هي أبرز الأعطال التي تشملها خدمة تصليح شاشات التلفزيون؟",
    answer:
      "تشمل خدمة تصليح شاشات فحص ومتابعة الأعطال الشائعة مثل ضعف أو انقطاع الإضاءة الخلفية، وجود صوت بدون صورة، مشاكل دائرة الباور وعدم استجابة الجهاز للتشغيل، بالإضافة إلى فحص مخارج التوصيل والصوت بحسب حالة كل شاشة.",
  },
  {
    question:
      "هل يمكنني طلب أكثر من خدمة مثل تصليح شاشات وتركيب دش أو كاميرات؟",
    answer:
      "نعم، يمكنك الاطلاع على صفحة كل خدمة لمعرفة تفاصيلها، أو التواصل مباشرة عبر واتساب لتوضيح الخدمات المطلوبة سواء كانت صيانة شاشة أو تركيب دش أو تركيب كاميرات أو اشتراكات IPTV.",
  },
  {
    question: "كيف أستفسر عن تركيب الدش وضبط الإشارة؟",
    answer:
      "يمكنك الدخول إلى صفحة تركيب دش للتعرف على نطاق الخدمة، ثم الضغط على زر الواتساب لإرسال تفاصيل الموقع أو المشكلة الحالية مثل ضعف الإشارة أو الحاجة إلى تركيب طبق جديد وبرمجة رسيفر.",
  },
  {
    question: "هل تناسب خدمات تركيب الكاميرات المنازل والمحلات التجارية؟",
    answer:
      "نعم، تم تصميم خدمة تركيب كاميرات لتناسب المنازل والوحدات السكنية وكذلك المحلات والأنشطة التجارية التي تحتاج إلى تنظيم زوايا المراقبة والتجهيز العملي المناسب للمكان.",
  },
  {
    question: "كيف تتم متابعة اشتراكات IPTV وتجديدها؟",
    answer:
      "من خلال صفحة اشتراكات IPTV يمكنك التعرف على طبيعة الخدمة وأسلوب التشغيل، ثم التواصل عبر واتساب للاستفسار عن التفعيل أو التجديد وتوضيح نوع الجهاز المستخدم لديك.",
  },
  {
    question: "ما هي أسرع طريقة للتواصل وحجز الخدمة؟",
    answer:
      "التواصل المباشر عبر زر واتساب هو الأسرع والأوضح؛ يتيح لك شرح طلبك باختصار والبدء في تنسيق الخطوات المناسبة لخدمة تصليح شاشات أو أي قسم آخر.",
  },
];

export default function HomePage() {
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
          className="pointer-events-none fixed inset-0 z-0 bg-slate-950/55"
        />

        <div className="relative z-10">
          <Navbar />

          <main>
            <section className="border-b border-white/10 py-14 md:py-20">
              <div className="mx-auto max-w-6xl px-4">
                <div className="grid items-center gap-10 lg:grid-cols-12">
                  <div className="space-y-6 lg:col-span-7">
                    <span className="inline-block rounded-full border border-sky-400/30 bg-sky-500/15 px-4 py-1.5 text-xs font-semibold text-sky-300 backdrop-blur-sm sm:text-sm">
                      خدمات الشاشات والدش والكاميرات و IPTV
                    </span>

                    <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                      تصليح شاشات وخدمات متكاملة بأسلوب منظم وسريع
                    </h1>

                    <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                      نقدم خدمات متكاملة تبدأ من تصليح شاشات التلفزيون بمختلف
                      أعطالها، مرورًا بخدمات تركيب الدش وضبط الإشارة، وتركيب
                      كاميرات المراقبة، وصولًا إلى اشتراكات IPTV. صممنا الموقع
                      ليكون واضحًا وسهل التصفح بحيث تصل إلى الخدمة التي تحتاجها
                      في خطوات بسيطة وتبدأ التواصل مباشرة عبر واتساب.
                    </p>

                    <p className="text-base leading-relaxed text-slate-200">
                      سواء كنت تبحث عن فحص شاشة متوقفة عن العمل، أو تجهيز نظام
                      دش مستقر، أو تأمين مكانك بكاميرات مراقبة، أو تفعيل اشتراك
                      IPTV، ستجد هنا عرضًا مباشرًا لكل قسم مع إمكانية الانتقال
                      إلى صفحته المستقلة أو مراسلتنا فورًا.
                    </p>

                    <div className="flex flex-wrap items-center gap-3.5 pt-2">
                      <a
                        href="#services"
                        className="rounded-xl bg-sky-500 px-6 py-3.5 text-base font-bold text-slate-950 transition hover:bg-sky-400"
                      >
                        استعرض الخدمات الأربعة
                      </a>

                      <a
                        href={WHATSAPP_HREF}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl bg-emerald-500 px-6 py-3.5 text-base font-bold text-slate-950 transition hover:bg-emerald-400"
                      >
                        تواصل عبر واتساب
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="overflow-hidden rounded-3xl border border-white/15 bg-slate-900/75 p-2.5 shadow-2xl backdrop-blur-sm">
                      <img
                        src="/hero-side.webp"
                        alt="تصليح شاشات وخدمات الصيانة والتركيب"
                        className="h-72 w-full rounded-2xl object-cover sm:h-96"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* سكشن الخدمات على هيئة كروت */}
            <section id="services" className="py-16 md:py-20">
              <div className="mx-auto max-w-6xl px-4">
                <div className="mb-10 max-w-3xl space-y-3">
                  <span className="inline-block rounded-lg border border-sky-400/30 bg-sky-500/15 px-3 py-1 text-xs font-bold text-sky-300 backdrop-blur-sm sm:text-sm">
                    الأقسام والخدمات
                  </span>
                  <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                    خدماتنا في تصليح شاشات والأنظمة المرتبطة بها
                  </h2>
                  <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                    تضم الصفحة الرئيسية أربعة أقسام رئيسية تم تخصيص صفحة مستقلة
                    لكل منها لتوضيح التفاصيل، مع إتاحة الطلب السريع عبر واتساب
                    من أي مكان. اختر الخدمة المناسبة لاحتياجك الآن:
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {SERVICES.map((service) => (
                    <article
                      key={service.href}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white/95 p-6 text-slate-900 shadow-lg backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-sky-400"
                    >
                      <div className="space-y-3.5">
                        <span className="inline-block rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                          {service.tag}
                        </span>
                        <h3 className="text-xl font-extrabold text-slate-900">
                          <Link
                            href={service.href}
                            className="transition hover:text-sky-600"
                          >
                            {service.title}
                          </Link>
                        </h3>
                        <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-col gap-2.5">
                        <Link
                          href={service.href}
                          className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-sky-600 sm:text-base"
                        >
                          تفاصيل {service.title}
                        </Link>
                        <a
                          href={WHATSAPP_HREF}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-bold text-emerald-800 transition hover:bg-emerald-100 sm:text-base"
                        >
                          اطلب عبر واتساب
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section
              id="portfolio"
              className="border-y border-white/10 bg-slate-950/45 py-16 backdrop-blur-[2px] md:py-20"
            >
              <div className="mx-auto max-w-6xl px-4">
                <div className="mb-10 max-w-3xl space-y-3">
                  <span className="inline-block rounded-lg border border-sky-400/30 bg-sky-500/15 px-3 py-1 text-xs font-bold text-sky-300 backdrop-blur-sm sm:text-sm">
                    أعمالنا السابقة
                  </span>
                  <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                    نماذج من أعمال الصيانة والتركيب والتشغيل
                  </h2>
                  <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                    نستعرض هنا أمثلة عملية لأعمال نفذناها في مختلف الأقسام
                    لتوضيح أسلوب العمل والاهتمام بالتفاصيل التي تضمن تشغيلًا
                    مستقرًا ومريحًا:
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {PORTFOLIO_ITEMS.map((item) => (
                    <article
                      key={item.title}
                      className="flex flex-col justify-between rounded-2xl border border-white/15 bg-slate-900/80 p-6 backdrop-blur-sm"
                    >
                      <div className="space-y-3">
                        <span className="inline-block rounded-lg bg-sky-500/15 px-3 py-1 text-xs font-bold text-sky-300">
                          {item.category}
                        </span>
                        <h3 className="text-xl font-extrabold text-white">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                          {item.summary}
                        </p>
                      </div>

                      <div className="mt-5">
                        <Link
                          href={item.href}
                          className="text-sm font-bold text-sky-400 transition hover:text-sky-300"
                        >
                          الانتقال إلى صفحة {item.category} ←
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section
              id="why-us"
              className="border-b border-white/10 py-16 md:py-20"
            >
              <div className="mx-auto max-w-6xl px-4">
                <div className="mb-10 max-w-3xl space-y-3">
                  <span className="inline-block rounded-lg border border-sky-400/30 bg-sky-500/15 px-3 py-1 text-xs font-bold text-sky-300 backdrop-blur-sm sm:text-sm">
                    لماذا يختارنا العملاء؟
                  </span>
                  <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                    ما يميزنا في تصليح شاشات والخدمات المتكاملة
                  </h2>
                  <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                    عندما يبحث العميل عن جهة موثوقة لصيانة الأجهزة أو تجهيز
                    الأنظمة المنزلية والتجارية، فإن الوضوح والالتزام وسرعة
                    التواصل تكون في مقدمة الأولويات. هذا ما نركز عليه في عملنا
                    اليومي:
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {ADVANTAGES.map((item, index) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-white/15 bg-slate-900/75 p-6 backdrop-blur-sm"
                    >
                      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950 text-sm font-extrabold text-sky-400">
                        0{index + 1}
                      </div>
                      <h3 className="text-lg font-extrabold text-white sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-10 rounded-2xl border border-white/15 bg-slate-900/80 p-6 backdrop-blur-sm sm:p-8">
                  <p className="text-base leading-relaxed text-slate-200">
                    نؤمن بأن تجربة الخدمة الناجحة تبدأ من الاستماع الجيد لطبيعة
                    المشكلة، سواء كانت تتعلق بخدمة تصليح شاشات أو تركيب دش أو
                    تركيب كاميرات أو اشتراكات IPTV، وتستمر بتقديم حل عملي يناسب
                    احتياجك الفعلي دون إطالة أو تعقيد.
                  </p>
                </div>
              </div>
            </section>

            <section
              id="reviews"
              className="border-b border-white/10 bg-slate-950/45 py-16 backdrop-blur-[2px] md:py-20"
            >
              <div className="mx-auto max-w-6xl px-4">
                <div className="mb-10 max-w-3xl space-y-3">
                  <span className="inline-block rounded-lg border border-sky-400/30 bg-sky-500/15 px-3 py-1 text-xs font-bold text-sky-300 backdrop-blur-sm sm:text-sm">
                    آراء العملاء
                  </span>
                  <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                    ماذا يقول عملاؤنا عن تجربتهم معنا؟
                  </h2>
                  <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                    ثقة العملاء هي المعيار الحقيقي لأي خدمة، وهذه انطباعات تعكس
                    تجربتهم في التواصل والتنفيذ والمتابعة:
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {CLIENT_REVIEWS.map((review) => (
                    <article
                      key={review.name}
                      className="flex flex-col justify-between rounded-2xl border border-white/15 bg-slate-900/80 p-6 backdrop-blur-sm"
                    >
                      <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                        “{review.quote}”
                      </p>

                      <div className="mt-5 border-t border-white/10 pt-4">
                        <div className="font-extrabold text-white">
                          {review.name}
                        </div>
                        <div className="text-xs font-semibold text-sky-400">
                          {review.service}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section id="faq" className="py-16 md:py-20">
              <div className="mx-auto max-w-5xl px-4">
                <div className="mb-10 max-w-3xl space-y-3">
                  <span className="inline-block rounded-lg border border-sky-400/30 bg-sky-500/15 px-3 py-1 text-xs font-bold text-sky-300 backdrop-blur-sm sm:text-sm">
                    الأسئلة الشائعة
                  </span>
                  <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                    إجابات سريعة عن تصليح شاشات وخدمات الموقع
                  </h2>
                  <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                    جمعنا هنا أبرز الأسئلة التي تتكرر حول الأقسام الأربعة وطريقة
                    التواصل لطلب الخدمة بسهولة.
                  </p>
                </div>

                <div className="space-y-4">
                  {FAQS.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-2xl border border-slate-200/80 bg-white/95 p-6 text-slate-900 shadow-md backdrop-blur-sm"
                    >
                      <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                        {faq.question}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="border-t border-white/10 py-16 md:py-20">
              <div className="mx-auto max-w-5xl px-4">
                <div className="rounded-3xl border border-white/15 bg-slate-950/80 p-8 backdrop-blur-sm sm:p-10 md:p-12">
                  <div className="max-w-3xl space-y-5">
                    <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/15 px-4 py-1.5 text-xs font-semibold text-emerald-300 sm:text-sm">
                      تواصل مباشر وفوري
                    </span>

                    <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                      جاهز لطلب خدمة تصليح شاشات أو الاستفسار عن أقسامنا؟
                    </h2>

                    <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                      تواصل معنا الآن عبر واتساب لبدء الاستفسار حول تصليح شاشات
                      التلفزيون أو تركيب الدش أو تركيب كاميرات المراقبة أو
                      اشتراكات IPTV. اكتب تفاصيل طلبك باختصار وسنكون معك لتوضيح
                      الخطوات التالية.
                    </p>

                    <div className="flex flex-wrap items-center gap-3.5 pt-2">
                      <a
                        href={WHATSAPP_HREF}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl bg-emerald-500 px-7 py-4 text-base font-extrabold text-slate-950 transition hover:bg-emerald-400"
                      >
                        ابدأ المحادثة على واتساب
                      </a>

                      <a
                        href="tel:+201024856600"
                        className="rounded-xl border border-slate-600 bg-slate-900/90 px-6 py-4 text-base font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800"
                      >
                        اتصال هاتفي: <span dir="ltr">01024856600</span>
                      </a>
                    </div>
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

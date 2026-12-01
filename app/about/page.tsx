import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
export default function AboutPage() {
  const whatsappNumber = "201028974974";
  const phoneNumber = "01024856600";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "مرحبًا، أرغب في الاستفسار أو حجز موعد صيانة / تركيب.",
  )}`;

  const advantages = [
    {
      title: "تخصص متعدد تحت إدارة واحدة",
      text: "نوفر لك فنيين متخصصين في صيانة الشاشات وأنظمة الدش وكاميرات المراقبة وخدمات البث الرقمي، مما يغنيك عن التعامل مع عدة جهات مختلفة لكل خدمة.",
    },
    {
      title: "تشخيص دقيق وشفافية كاملة",
      text: "نشرح لك تفاصيل العطل أو خطة التركيب بوضوح تام قبل البدء، مع توضيح الخيارات المتاحة والتكلفة الفعلية دون أي رسوم خفية أو مفاجآت.",
    },
    {
      title: "الالتزام بالمواعيد وسرعة الاستجابة",
      text: "نقدر قيمة وقتك، لذلك ننسق مواعيد الزيارة بدقة ونحرص على الوصول في الوقت المحدد وإنجاز العمل بأعلى سرعة ممكنة دون الإخلال بالجودة.",
    },
    {
      title: "جودة التوصيلات والتشطيب النظيف",
      text: "نهتم بالشكل الجمالي للمكان أثناء تمديد الأسلاك أو تثبيت الشاشات والكاميرات، بحيث يبدو التركيب مرتبًا وآمنًا ومندمجًا مع ديكور المنزل أو المكتب.",
    },
    {
      title: "دعم فني ومتابعة بعد التنفيذ",
      text: "لا تنتهي علاقتنا بالعميل بمجرد مغادرة المكان، بل نبقى متاحين للرد على أي استفسار تقني أو ضبط إعدادات إضافية عبر الهاتف أو واتساب.",
    },
  ];

  const pastWorks = [
    {
      title: "صيانة وتجديد شاشات Smart وLED كبيرة الحجم",
      text: "أتممنا بنجاح إصلاح عشرات الشاشات من مقاسات 50 و55 و65 بوصة لماركات متعددة، شملت استبدال مساطر الإضاءة الخلفية بالكامل، وإصلاح دوائر الباور، ومعالجة أعطال الصوت والصورة مع إعادة الشاشة للعمل بكفاءتها الأصلية.",
    },
    {
      title: "تأسيس نظام دش مركزي لعمارة سكنية مكونة من 12 وحدة",
      text: "قمنا بتركيب أطباق استقبال عالية الكفاءة وتوزيع الإشارة عبر سويتش مركزي وكابلات معزولة لجميع الشقق، مع ضبط إشارة نايل سات والأقمار الأوروبية بنسب استقبال مرتفعة ومستقرة طوال العام.",
    },
    {
      title: "تجهيز منظومة كاميرات مراقبة متكاملة لمعرض تجاري ومخزن",
      text: "نفذنا تركيب 16 كاميرا داخلية وخارجية عالية الدقة مع رؤية ليلية واضحة، وتوصيلها بجهاز تسجيل مركزي مع ربط البث المباشر والتنبيهات على هواتف إدارة المعرض لمتابعة العمل عن بُعد على مدار الساعة.",
    },
    {
      title: "تجهيز استراحات ومقاهي رياضية بأنظمة عرض وبث متزامنة",
      text: "تولينا تثبيت عدة شاشات عرض بزاويا رؤية مدروسة، وتوصيلها بنظام استقبال فضائي واشتراكات IPTV مستقرة بدون تقطيع لضمان تجربة مشاهدة مريحة للرواد خلال المباريات والفعاليات.",
    },
    {
      title: "إعادة تأهيل وتنظيم شبكات الكابلات للمنازل والشقق الحديثة",
      text: "أعدنا تخطيط وتنظيم توصيلات الدش والإنترنت والكاميرات المخفية داخل الجدران لعدد كبير من الوحدات السكنية، مع إزالة الأسلاك العشوائية وتوحيد مخارج التوصيل بشكل أنيق.",
    },
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-950 text-white">
        <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
          <section className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/70 p-6 sm:p-8">
            <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-300">
              من نحن ورؤيتنا
            </span>
            <h1 className="text-2xl font-extrabold leading-snug text-white sm:text-4xl">
              من نحن ورؤيتنا في تقديم خدمات الصيانة والتركيب المتكاملة
            </h1>
            <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
              نحن فريق فني متخصص في تقديم حلول صيانة وتركيب الأنظمة الإلكترونية
              والمرئية للمنازل والشركات والمحلات التجارية، حيث نجمع تحت سقف واحد
              بين صيانة وتصليح شاشات التلفزيون بمختلف أنواعها، وتركيب وضبط أنظمة
              الدش والأقمار الصناعية، وتنفيذ وربط كاميرات المراقبة، وتفعيل
              اشتراكات IPTV المستقرة. انطلقت فكرة عملنا من ملاحظة واضحة في سوق
              الصيانة والخدمات الفنية، وهي أن العميل كثيرًا ما يواجه صعوبة في
              العثور على جهة فنية تجمع بين التشخيص الدقيق، والالتزام بالمواعيد،
              والوضوح الكامل في شرح خطوات العمل قبل البدء في أي إجراء. لذلك
              بنينا نظام عملنا على أساس البساطة والاحترافية؛ بحيث يجد العميل جهة
              واحدة موثوقة تتولى فحص جهازه أو تجهيز موقعه بأسلوب منظم دون تعقيد
              أو إهدار للوقت.
            </p>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              نؤمن بأن جودة الخدمة الفنية لا تقاس فقط بإصلاح العطل الظاهر أو
              تشغيل الجهاز لحظيًا، بل تقاس باستقرار الأداء على المدى الطويل
              وسهولة استخدام العميل للنظام بعد انتهاء الزيارة أو الصيانة. سواء
              كنت تواجه مشكلة مفاجئة في شاشة التلفزيون من حيث اختفاء الصورة أو
              ضعف الإضاءة أو تعطل دائرة الباور، أو كنت ترغب في تأسيس شبكة دش
              مركزية أو فردية خالية من التقطيع، أو تبحث عن تأمين منزلك ومحل عملك
              بكاميرات مراقبة واضحة مرتبطة بهاتفك المحمول، فإن هدفنا الأساسي هو
              تقديم حل عملي مدروس يناسب طبيعة المكان وميزانية العميل دون مبالغة
              أو اقتراحات غير ضرورية.
            </p>
          </section>

          <section className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/70 p-6 sm:p-8">
            <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-300">
              منهجية العمل
            </span>
            <h2 className="text-xl font-extrabold leading-snug text-white sm:text-3xl">
              منهجيتنا في الفحص والتنفيذ وضمان جودة الخدمة
            </h2>
            <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
              نعتمد في جميع خدماتنا على منهجية عمل واضحة تبدأ من لحظة تواصلك
              معنا وتستمر حتى التأكد التام من كفاءة التشغيل بعد الانتهاء. في
              البداية، نستمع إلى تفاصيل المشكلة أو متطلبات التركيب التي تحتاجها
              لتحديد الأدوات وقطع الغيار أو التجهيزات المناسبة مسبقًا، مما يختصر
              وقت الفحص ويجعل الزيارة الفنية أكثر كفاءة. وعند المعاينة الفعلية،
              نبدأ بفحص شامل لمصدر العطل أو طبيعة الموقع؛ ففي صيانة الشاشات
              نختبر دوائر التغذية والإضاءة الخلفية واللوحة الرئيسية والشاشة بدقة
              لتحديد السبب الحقيقي وراء الخلل بدلًا من الاكتفاء بحلول مؤقتة.
            </p>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              أما في أعمال تركيب الدش وكاميرات المراقبة، فإننا نولي اهتمامًا
              خاصًا للبنية التحتية للتوصيلات، بداية من اختيار الكابلات النحاسية
              الجيدة ومقاومة التداخلات، مرورًا بتثبيت الحوامل والزوايا بإحكام
              لتحمل العوامل الجوية، وصولًا إلى ضبط الزوايا والإعدادات البرمجية
              بأحدث أجهزة القياس لضمان أعلى نقاء للصورة وقوة للإشارة. وبعد إتمام
              العمل، نحرص على تجربة النظام بالكامل أمام العميل، وشرح طريقة
              التعامل معه أو الحفاظ عليه، مع تقديم ضمان واضح على أعمال الصيانة
              وقطع الغيار المستخدمة، لأننا نعتبر ثقة العميل واستمرار تعامله معنا
              هما المعيار الحقيقي لنجاحنا في هذا المجال.
            </p>
          </section>

          <section className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/70 p-6 sm:p-8">
            <div className="space-y-2">
              <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-300">
                مميزاتنا
              </span>
              <h2 className="text-xl font-extrabold leading-snug text-white sm:text-3xl">
                لماذا يختارنا العملاء في الصيانة والتركيبات الفنية؟
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                يحرص عملاؤنا على الاستمرار في التعامل معنا وترشيحنا للآخرين بفضل
                مجموعة من المعايير الثابتة التي نلتزم بها في كل مهمة صغيرة كانت
                أو كبيرة:
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {advantages.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-slate-950/70 p-5"
                >
                  <h3 className="text-base font-bold text-emerald-300 sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/70 p-6 sm:p-8">
            <div className="space-y-2">
              <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-300">
                أعمالنا السابقة
              </span>
              <h2 className="text-xl font-extrabold leading-snug text-white sm:text-3xl">
                نماذج من أعمالنا السابقة ومشاريعنا المنفذة
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                على مدار سنوات عملنا، نفذنا مئات المهام الناجحة بين صيانة
                الأجهزة المنزلية وتأسيس الأنظمة المتكاملة للمنشآت التجارية
                والسكنية، ومن أبرز نماذج أعمالنا السابقة:
              </p>
            </div>

            <div className="space-y-4">
              {pastWorks.map((work) => (
                <div
                  key={work.title}
                  className="rounded-2xl border border-white/10 bg-slate-950/70 p-5"
                >
                  <h3 className="text-base font-bold text-white sm:text-lg">
                    {work.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {work.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-5 rounded-3xl border border-emerald-400/25 bg-slate-900 p-6 sm:p-8">
            <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-300">
              تواصل معنا الآن
            </span>
            <h2 className="text-2xl font-extrabold leading-snug text-white sm:text-3xl">
              تواصل معنا الآن لطلب الصيانة أو المعاينة
            </h2>
            <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
              سواء كنت بحاجة إلى صيانة سريعة لشاشة التلفزيون، أو تركيب وضبط طبق
              دش، أو تأمين منزلك ومشروعك بكاميرات مراقبة احترافية، أو تفعيل
              اشتراك IPTV مستقر، فريقنا جاهز للرد على استفساراتك وتحديد أقرب
              موعد يناسبك. تواصل معنا مباشرة الآن عبر الهاتف أو رسائل واتساب
              وسنساعدك في اختيار الحل الأنسب لك بكل وضوح وسرعة.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
              >
                واتساب: 01028974974
              </a>
              <a
                href={`tel:${phoneNumber}`}
                className="rounded-xl border border-white/20 bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:border-emerald-400/50 hover:text-emerald-300"
              >
                اتصال هاتفي: 01024856600
              </a>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const WHATSAPP_NUMBER = "201028974974";
const PHONE_NUMBER = "01024856600";

export default function WarrantyTermsPage() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "مرحبًا، أرغب في الاستفسار بخصوص شروط الضمان أو متابعة خدمة سابقة.",
  )}`;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-950 text-white">
        <div className="mx-auto max-w-4xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
          <section className="space-y-3 rounded-3xl border border-white/10 bg-slate-900/70 p-6 sm:p-8">
            <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-300">
              الضمان والاستخدام
            </span>
            <h1 className="text-2xl font-extrabold leading-snug text-white sm:text-4xl">
              شروط الضمان والاستخدام
            </h1>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              صفحة مختصرة وواضحة توضح قواعد الضمان على أعمال الصيانة وقطع الغيار
              وشروط استخدام الموقع وطلب الخدمات.
            </p>
          </section>

          <section className="space-y-3 rounded-3xl border border-white/10 bg-slate-900/70 p-6 sm:p-7">
            <h2 className="text-lg font-extrabold text-emerald-300 sm:text-xl">
              1. نطاق الضمان
            </h2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-slate-200 sm:text-base">
              <li>
                • يسري الضمان على العطل المحدد الذي تم إصلاحه أو على قطعة الغيار
                التي تم تركيبها وفق ما يتم الاتفاق عليه عند تسليم الجهاز أو
                إتمام الخدمة.
              </li>
              <li>
                • يبدأ سريان الضمان من تاريخ إنهاء الصيانة أو التركيب، ويُرجى
                الاحتفاظ بتفاصيل الفاتورة أو سجل التواصل لتسهيل المتابعة.
              </li>
              <li>
                • في حال ظهور نفس العطل المشمول بالضمان خلال فترة الضمان، يتم
                إعادة الفحص والمعالجة وفق شروط الخدمة.
              </li>
            </ul>
          </section>

          <section className="space-y-3 rounded-3xl border border-white/10 bg-slate-900/70 p-6 sm:p-7">
            <h2 className="text-lg font-extrabold text-emerald-300 sm:text-xl">
              2. الحالات المستثناة من الضمان
            </h2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-slate-200 sm:text-base">
              <li>
                • الأضرار الناتجة عن سوء الاستخدام، أو الكسر، أو السقوط، أو
                الصدمات، أو دخول السوائل والرطوبة.
              </li>
              <li>
                • الأعطال الناتجة عن ارتفاع مفاجئ في التيار الكهربائي أو تقلبات
                الجهد أو العوامل الجوية القاسية مثل الصواعق والرياح الشديدة.
              </li>
              <li>
                • أي فتح أو صيانة أو تعديل يتم بواسطة فني آخر أو جهة غير مختصة
                بعد انتهاء الخدمة.
              </li>
              <li>
                • الأعطال الجديدة غير المرتبطة بالعطل الذي تمت معالجته مسبقًا.
              </li>
            </ul>
          </section>

          <section className="space-y-3 rounded-3xl border border-white/10 bg-slate-900/70 p-6 sm:p-7">
            <h2 className="text-lg font-extrabold text-emerald-300 sm:text-xl">
              3. شروط استخدام الموقع والخدمات
            </h2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-slate-200 sm:text-base">
              <li>
                • يُستخدم الموقع لتقديم معلومات تعريفية عن خدمات صيانة الشاشات،
                وتركيب الدش، وكاميرات المراقبة، واشتراكات IPTV، وتسهيل التواصل
                وطلب المواعيد.
              </li>
              <li>
                • التقديرات الأولية أو المعلومات العامة المعروضة لا تُعد تسعيرًا
                نهائيًا قبل الفحص الفعلي للجهاز أو معاينة موقع التركيب.
              </li>
              <li>
                • يلتزم المستخدم بتقديم بيانات صحيحة وواضحة عند حجز موعد أو
                إرسال استفسار لضمان دقة التنفيذ.
              </li>
            </ul>
          </section>

          <section className="space-y-4 rounded-3xl border border-emerald-400/25 bg-slate-900 p-6 sm:p-7">
            <h2 className="text-xl font-extrabold text-white">
              استفسار عن الضمان أو خدمة سابقة؟
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              تواصل معنا مباشرة عبر واتساب أو الهاتف وسنساعدك في أسرع وقت، أو
              اطّلع على{" "}
              <Link
                href="/privacy-policy"
                className="font-bold text-emerald-300 underline underline-offset-4 hover:text-emerald-200"
              >
                سياسة الخصوصية
              </Link>
              .
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-emerald-500 px-5 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-400"
              >
                واتساب: 01028974974
              </a>
              <a
                href={`tel:${PHONE_NUMBER}`}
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

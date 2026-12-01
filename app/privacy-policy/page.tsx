import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const WHATSAPP_NUMBER = "201028974974";
const PHONE_NUMBER = "01024856600";

export default function PrivacyPolicyPage() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "مرحبًا، لدي استفسار بخصوص سياسة الخصوصية أو بيانات التواصل.",
  )}`;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-950 text-white">
        <div className="mx-auto max-w-4xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
          {/* رأس الصفحة */}
          <section className="space-y-3 rounded-3xl border border-white/10 bg-slate-900/70 p-6 sm:p-8">
            <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-300">
              سياسة الخصوصية
            </span>
            <h1 className="text-2xl font-extrabold leading-snug text-white sm:text-4xl">
              سياسة الخصوصية
            </h1>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              نحترم خصوصيتك ونلتزم بالتعامل مع بيانات التواصل والاستفسارات بوضوح
              ومسؤولية عند استخدام الموقع أو طلب خدماتنا الفنية.
            </p>
          </section>

          {/* 1. البيانات التي قد نطلع عليها */}
          <section className="space-y-3 rounded-3xl border border-white/10 bg-slate-900/70 p-6 sm:p-7">
            <h2 className="text-lg font-extrabold text-emerald-300 sm:text-xl">
              1. البيانات التي نستخدمها عند التواصل
            </h2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-slate-200 sm:text-base">
              <li>
                • البيانات التي تقدمها طواعية عند التواصل معنا عبر الهاتف أو
                واتساب أو نموذج الطلب السريع، مثل الاسم ورقم الهاتف ونوع الخدمة
                المطلوبة ووصف العطل أو المنطقة.
              </li>
              <li>
                • لا نطلب منك بيانات حساسة أو كلمات مرور خاصة بحساباتك الشخصية
                لإتمام فحص أو صيانة أو تركيب الأجهزة.
              </li>
              <li>
                • عند استخدام نموذج الطلب السريع أو رابط واتساب، يتم تجهيز
                الرسالة لتفتح في تطبيق واتساب وتُرسل بإرادتك المباشرة.
              </li>
            </ul>
          </section>

          {/* 2. كيفية استخدام البيانات */}
          <section className="space-y-3 rounded-3xl border border-white/10 bg-slate-900/70 p-6 sm:p-7">
            <h2 className="text-lg font-extrabold text-emerald-300 sm:text-xl">
              2. كيف نستخدم هذه البيانات؟
            </h2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-slate-200 sm:text-base">
              <li>
                • الرد على استفساراتك وتقديم المعلومات المناسبة حول خدمات صيانة
                الشاشات، وتركيب الدش، وكاميرات المراقبة، واشتراكات IPTV.
              </li>
              <li>
                • تنسيق وتأكيد مواعيد الزيارة والفحص أو التنفيذ وتحديد التفاصيل
                الفنية اللازمة.
              </li>
              <li>
                • متابعة جودة الخدمة والدعم الفني أو مراجعة سجل الخدمة عند
                الحاجة.
              </li>
            </ul>
          </section>

          {/* 3. حماية البيانات ومشاركتها */}
          <section className="space-y-3 rounded-3xl border border-white/10 bg-slate-900/70 p-6 sm:p-7">
            <h2 className="text-lg font-extrabold text-emerald-300 sm:text-xl">
              3. حماية البيانات وعدم مشاركتها عشوائيًا
            </h2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-slate-200 sm:text-base">
              <li>
                • لا نقوم ببيع أو تأجير أو تداول بيانات التواصل الخاصة بعملائنا
                أو زوار الموقع لأي جهة خارجية لأغراض دعائية.
              </li>
              <li>
                • قد يحتوي الموقع على روابط لخدمات أو تطبيقات خارجية مثل واتساب،
                وتخضع تلك المنصات لسياسات الخصوصية الخاصة بها عند الانتقال
                إليها.
              </li>
              <li>
                • قد نقوم بتحديث هذه الصفحة من وقت لآخر لتعكس أي تحسينات أو
                تغييرات في طريقة تقديم الخدمات.
              </li>
            </ul>
          </section>

          {/* 4. تواصل مباشر */}
          <section className="space-y-4 rounded-3xl border border-emerald-400/25 bg-slate-900 p-6 sm:p-7">
            <h2 className="text-xl font-extrabold text-white">
              هل لديك استفسار حول الخصوصية؟
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              يمكنك التواصل معنا مباشرة في أي وقت، كما يمكنك مراجعة{" "}
              <Link
                href="/warranty-terms"
                className="font-bold text-emerald-300 underline underline-offset-4 hover:text-emerald-200"
              >
                شروط الضمان والاستخدام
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

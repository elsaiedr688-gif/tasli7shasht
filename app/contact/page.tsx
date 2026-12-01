"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const WHATSAPP_NUMBER = "201028974974";
const PHONE_NUMBER = "01024856600";

const QUICK_SERVICES = [
  {
    title: "صيانة وتصليح شاشات",
    href: "/tv-repair",
    desc: "فحص وإصلاح أعطال الشاشات والإضاءة والباور والصوت والصورة.",
  },
  {
    title: "تركيب وضبط دش",
    href: "/dish-installation",
    desc: "تركيب أطباق استقبال وتوزيع مركزي وضبط إشارة بدقة وثبات.",
  },
  {
    title: "تركيب كاميرات مراقبة",
    href: "/cameras-installation",
    desc: "تأسيس وتشغيل كاميرات داخلية وخارجية وربطها بالهاتف المحمول.",
  },
  {
    title: "اشتراكات IPTV",
    href: "/iptv-subscriptions",
    desc: "تفعيل وتجديد اشتراكات مستقرة على الشاشات الذكية والرسيفرات.",
  },
];

const FAQS = [
  {
    q: "كيف يتم حجز موعد الفحص أو التركيب؟",
    a: "تقدر تتواصل معانا مباشرة عبر واتساب أو الهاتف وتوضح نوع الخدمة والمشكلة أو المكان، وهننسق معاك أقرب موعد مناسب.",
  },
  {
    q: "هل يمكن إرسال وصف أو فيديو للعطل قبل الزيارة؟",
    a: "أكيد، إرسال تفاصيل العطل أو وصف واضح عبر واتساب يساعدنا في تجهيز الأدوات واحتمالات قطع الغيار قبل التحرك.",
  },
  {
    q: "ما هي أسرع وسيلة للرد الفوري؟",
    a: "التواصل المباشر عبر واتساب على الرقم 01028974974 أو الاتصال الهاتفي على الرقم 01024856600.",
  },
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [service, setService] = useState("صيانة وتصليح شاشات");
  const [details, setDetails] = useState("");

  const directWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "مرحبًا، أرغب في التواصل بخصوص حجز خدمة صيانة أو تركيب.",
  )}`;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = [
      "مرحبًا، أرغب في طلب خدمة جديدة:",
      name.trim() ? `الاسم: ${name.trim()}` : null,
      clientPhone.trim() ? `رقم الهاتف: ${clientPhone.trim()}` : null,
      `نوع الخدمة: ${service}`,
      details.trim() ? `التفاصيل: ${details.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message,
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-950 text-white">
        <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
          {/* السكشن الأول: العنوان والترحيب */}
          <section className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/70 p-6 sm:p-8">
            <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-300">
              تواصل معنا
            </span>
            <h1 className="text-2xl font-extrabold leading-snug text-white sm:text-4xl">
              احجز صيانتك أو استفسر عن خدمات التركيب والتفعيل
            </h1>
            <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
              سواء كنت تحتاج إلى فحص وإصلاح عطل في شاشة التلفزيون، أو تركيب وضبط
              دش، أو تجهيز كاميرات مراقبة، أو تفعيل اشتراك IPTV، يمكنك التواصل
              معنا مباشرة في خطوات سريعة واختيار الطريقة الأنسب لك.
            </p>
          </section>

          {/* السكشن الثاني: قنوات التواصل المباشر + نموذج الطلب السريع */}
          <section className="grid gap-6 lg:grid-cols-12">
            {/* بطاقات التواصل المباشر */}
            <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/70 p-6 lg:col-span-5 sm:p-7">
              <h2 className="text-xl font-extrabold text-white">
                التواصل المباشر
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                تواصل معنا مباشرة لتحديد الموعد أو الاستفسار السريع عن الخدمة:
              </p>

              <div className="space-y-3 pt-1">
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-2xl border border-emerald-400/30 bg-emerald-500/15 p-4 transition hover:bg-emerald-500/25"
                >
                  <div className="text-xs font-semibold text-emerald-300">
                    واتساب مباشر
                  </div>
                  <div className="mt-1 text-base font-extrabold text-white">
                    01028974974
                  </div>
                </a>

                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="block rounded-2xl border border-white/10 bg-slate-950/80 p-4 transition hover:border-emerald-400/40"
                >
                  <div className="text-xs font-semibold text-slate-400">
                    اتصال هاتفي
                  </div>
                  <div className="mt-1 text-base font-extrabold text-white">
                    01024856600
                  </div>
                </a>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-xs leading-relaxed text-slate-300 sm:text-sm">
                <span className="font-bold text-white">تنويه سريع:</span> عند
                التواصل عبر واتساب أو الهاتف، يُفضّل ذكر نوع الجهاز أو الخدمة
                ووصف مختصر للمطلوب لتسريع الرد وتحديد الموعد بدقة.
              </div>
            </div>

            {/* نموذج طلب سريع عبر واتساب */}
            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 lg:col-span-7 sm:p-7">
              <h2 className="text-xl font-extrabold text-white">
                نموذج طلب خدمة سريع
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-300">
                اكتب بياناتك واختَر الخدمة ليتم تجهيز رسالتك وفتح واتساب مباشرة:
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold text-slate-200 sm:text-sm"
                    >
                      الاسم
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="اكتب اسمك"
                      className="w-full rounded-xl border border-white/15 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-400"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-xs font-semibold text-slate-200 sm:text-sm"
                    >
                      رقم التليفون
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="01xxxxxxxxx"
                      className="w-full rounded-xl border border-white/15 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-400"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="mb-1.5 block text-xs font-semibold text-slate-200 sm:text-sm"
                  >
                    نوع الخدمة المطلوبة
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none transition focus:border-emerald-400"
                  >
                    <option value="صيانة وتصليح شاشات">
                      صيانة وتصليح شاشات
                    </option>
                    <option value="تركيب وضبط دش">تركيب وضبط دش</option>
                    <option value="تركيب كاميرات مراقبة">
                      تركيب كاميرات مراقبة
                    </option>
                    <option value="اشتراك IPTV">اشتراك IPTV</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="mb-1.5 block text-xs font-semibold text-slate-200 sm:text-sm"
                  >
                    تفاصيل العطل أو المطلوب
                  </label>
                  <textarea
                    id="contact-details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="مثال: شاشة 55 بوصة الصوت شغال والصورة فاصلة، أو تركيب كاميرات لمحل..."
                    className="w-full rounded-xl border border-white/15 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-emerald-500 px-5 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-400"
                >
                  إرسال الطلب عبر واتساب
                </button>
              </form>
            </div>
          </section>

          {/* السكشن الثالث: خدماتنا السريعة */}
          <section className="space-y-5 rounded-3xl border border-white/10 bg-slate-900/70 p-6 sm:p-8">
            <div className="space-y-1">
              <h2 className="text-xl font-extrabold text-white sm:text-2xl">
                استعرض تفاصيل خدماتنا قبل الحجز
              </h2>
              <p className="text-sm text-slate-300">
                اختر الخدمة للاطلاع على تفاصيلها الكاملة:
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {QUICK_SERVICES.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl border border-white/10 bg-slate-950/70 p-5 transition hover:border-emerald-400/40"
                >
                  <h3 className="text-base font-bold text-emerald-300">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {item.desc}
                  </p>
                </Link>
              ))}
            </div>
          </section>

          {/* السكشن الرابع: أسئلة شائعة مختصرة */}
          <section className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/70 p-6 sm:p-8">
            <h2 className="text-xl font-extrabold text-white sm:text-2xl">
              أسئلة شائعة حول التواصل والحجز
            </h2>
            <div className="space-y-3">
              {FAQS.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-white/10 bg-slate-950/70 p-5"
                >
                  <h3 className="text-base font-bold text-white">{faq.q}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

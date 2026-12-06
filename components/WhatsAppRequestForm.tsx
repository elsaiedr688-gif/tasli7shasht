"use client";

import { useState, type FormEvent } from "react";
import { SERVICES, whatsappLink } from "../lib/site";
import { buttonStyles } from "./ui";

const fieldClass =
  "w-full rounded-xl border border-white/15 bg-slate-950/80 px-4 py-3 text-base text-white placeholder-slate-500 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30";

const labelClass = "mb-1.5 block text-sm font-semibold text-slate-200";

export default function WhatsAppRequestForm() {
  const [name, setName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [service, setService] = useState<string>(SERVICES[0].title);
  const [details, setDetails] = useState("");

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

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            الاسم
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="اكتب اسمك"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className={labelClass}>
            رقم التليفون
          </label>
          <input
            id="contact-phone"
            type="tel"
            dir="ltr"
            inputMode="tel"
            autoComplete="tel"
            value={clientPhone}
            onChange={(e) => setClientPhone(e.target.value)}
            placeholder="01xxxxxxxxx"
            className={`${fieldClass} text-right`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-service" className={labelClass}>
          نوع الخدمة المطلوبة
        </label>
        <select
          id="contact-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className={fieldClass}
        >
          {SERVICES.map((s) => (
            <option key={s.href} value={s.title}>
              {s.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-details" className={labelClass}>
          تفاصيل العطل أو المطلوب
        </label>
        <textarea
          id="contact-details"
          rows={4}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="مثال: شاشة 55 بوصة الصوت شغال والصورة فاصلة، أو تركيب كاميرات لمحل..."
          className={fieldClass}
        />
      </div>

      <button type="submit" className={`${buttonStyles.whatsapp} w-full`}>
        إرسال الطلب عبر واتساب
      </button>
    </form>
  );
}

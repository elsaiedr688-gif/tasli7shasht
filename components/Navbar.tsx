"use client";

import { useState } from "react";
import Link from "next/link";

const WHATSAPP_URL =
  "https://wa.me/201028974974?text=" +
  encodeURIComponent("مرحبًا، أرغب في الاستفسار عن خدماتكم.");

const SERVICE_ITEMS = [
  { title: "تصليح شاشات", href: "/tv-repair" },
  { title: "تركيب دش", href: "/dish-installation" },
  { title: "تركيب كاميرات", href: "/cameras-installation" },
  { title: "اشتراكات IPTV", href: "/iptv-subscriptions" },
];

export default function Navbar() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const closeAllMenus = () => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <header
      dir="rtl"
      className="sticky top-0 z-40 border-b border-slate-800/90 bg-slate-950/95 text-white backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link
          href="/"
          onClick={closeAllMenus}
          className="flex items-center gap-3.5"
        >
          <img
            src="/logo.jfif"
            alt="تصليح شاشات"
            className="h-14 w-14 rounded-xl border border-slate-700 bg-slate-100 object-contain p-1 sm:h-16 sm:w-16"
          />
          <div className="flex flex-col">
            <span className="text-lg font-extrabold text-white sm:text-xl">
              تصليح شاشات
            </span>
            <span className="hidden text-xs font-medium text-slate-400 sm:block sm:text-sm">
              صيانة • دش • كاميرات • IPTV
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <Link
            href="/"
            onClick={closeAllMenus}
            className="text-base font-extrabold text-slate-200 transition hover:text-sky-400 lg:text-lg"
          >
            الرئيسية
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className="inline-flex items-center gap-2 text-base font-extrabold text-slate-200 transition hover:text-sky-400 lg:text-lg"
            >
              <span>خدماتنا</span>
              <span className="text-sm text-sky-400">
                {servicesOpen ? "▲" : "▼"}
              </span>
            </button>

            {servicesOpen && (
              <div className="absolute right-0 mt-3 w-64 rounded-2xl border border-slate-700 bg-slate-900 p-2.5 shadow-2xl">
                <div className="flex flex-col space-y-1.5">
                  {SERVICE_ITEMS.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      onClick={closeAllMenus}
                      className="rounded-xl px-4 py-3 text-base font-bold text-slate-200 transition hover:bg-slate-800 hover:text-sky-400"
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/about"
            onClick={closeAllMenus}
            className="text-base font-extrabold text-slate-200 transition hover:text-sky-400 lg:text-lg"
          >
            من نحن
          </Link>

          <Link
            href="/contact"
            onClick={closeAllMenus}
            className="text-base font-extrabold text-slate-200 transition hover:text-sky-400 lg:text-lg"
          >
            تواصل معنا
          </Link>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeAllMenus}
            className="rounded-xl bg-emerald-500 px-5 py-2.5 text-base font-extrabold text-slate-950 transition hover:bg-emerald-400 lg:text-lg"
          >
            تواصل عبر واتساب
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label="فتح القائمة"
          className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-base font-extrabold text-white transition hover:bg-slate-800 md:hidden"
        >
          {mobileMenuOpen ? "إغلاق ✕" : "القائمة ☰"}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-slate-800 bg-slate-950 px-4 py-5 md:hidden">
          <div className="flex flex-col space-y-3">
            <Link
              href="/"
              onClick={closeAllMenus}
              className="rounded-xl px-3.5 py-2.5 text-lg font-bold text-slate-200 transition hover:bg-slate-900 hover:text-sky-400"
            >
              الرئيسية
            </Link>

            <div className="rounded-xl border border-slate-800 bg-slate-900/60">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                className="flex w-full items-center justify-between px-4 py-3 text-lg font-bold text-slate-200"
              >
                <span>خدماتنا</span>
                <span className="text-sm text-sky-400">
                  {mobileServicesOpen ? "▲" : "▼"}
                </span>
              </button>

              {mobileServicesOpen && (
                <div className="flex flex-col space-y-1.5 border-t border-slate-800 px-2.5 py-2.5">
                  {SERVICE_ITEMS.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      onClick={closeAllMenus}
                      className="rounded-lg px-3.5 py-2.5 text-base font-bold text-slate-300 transition hover:bg-slate-800 hover:text-sky-400"
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/about"
              onClick={closeAllMenus}
              className="rounded-xl px-3.5 py-2.5 text-lg font-bold text-slate-200 transition hover:bg-slate-900 hover:text-sky-400"
            >
              من نحن
            </Link>

            <Link
              href="/contact"
              onClick={closeAllMenus}
              className="rounded-xl px-3.5 py-2.5 text-lg font-bold text-slate-200 transition hover:bg-slate-900 hover:text-sky-400"
            >
              تواصل معنا
            </Link>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeAllMenus}
              className="mt-2 rounded-xl bg-emerald-500 px-4 py-3.5 text-center text-base font-extrabold text-slate-950 transition hover:bg-emerald-400"
            >
              تواصل عبر واتساب
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

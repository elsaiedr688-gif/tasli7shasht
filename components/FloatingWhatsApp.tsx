"use client";

const WHATSAPP_NUMBER = "201028974974";
const DEFAULT_MESSAGE = "مرحبًا، أرغب في الاستفسار أو حجز موعد صيانة / تركيب.";

export default function FloatingWhatsApp() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    DEFAULT_MESSAGE,
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل معنا عبر واتساب على الرقم 01028974974"
      title="تواصل عبر واتساب"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full border border-emerald-300/40 bg-emerald-500 px-4 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-950/60 transition hover:scale-105 hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-300"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5 shrink-0"
        aria-hidden="true"
      >
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.762.461 3.484 1.336 5.004L2 22l5.164-1.352A9.927 9.927 0 0 0 12.031 22c5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2Zm5.805 14.125c-.242.68-1.402 1.301-1.934 1.383-.508.078-1.152.113-1.855-.113-.426-.137-.977-.316-1.684-.621-2.961-1.277-4.895-4.258-5.043-4.457-.148-.199-1.203-1.602-1.203-3.055 0-1.453.758-2.168 1.027-2.465.27-.297.586-.371.781-.371.195 0 .391.004.563.012.18.008.422-.066.66.504.242.582.828 2.02.902 2.168.074.148.125.32.023.516-.102.199-.152.32-.301.492-.148.172-.313.387-.445.516-.148.148-.305.313-.133.613.172.301.766 1.262 1.645 2.043 1.129 1.008 2.082 1.32 2.379 1.469.297.148.469.125.645-.074.176-.199.742-.867.941-1.164.199-.297.398-.246.672-.148.273.098 1.734.816 2.031.965.297.148.496.223.57.348.074.125.074.723-.168 1.402Z" />
      </svg>
      <span className="hidden sm:inline">واتساب</span>
    </a>
  );
}

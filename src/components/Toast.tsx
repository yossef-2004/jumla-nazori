"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";
import { CheckIcon, WhatsAppIcon } from "./Icons";
import { whatsappLink } from "@/data/site";

export default function Toast() {
  const { toast } = useCart();
  return (
    <>
      <div
        aria-live="polite"
        className={`pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4 transition-all duration-300 sm:bottom-6 ${
          toast ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        {toast && (
          <div className="pointer-events-auto flex max-w-md items-center gap-3 rounded-2xl bg-navy-900 px-4 py-3 text-sm font-bold text-white shadow-xl">
            <CheckIcon className="h-5 w-5 shrink-0 text-emerald-400" />
            <span className="line-clamp-2">{toast}</span>
            <Link href="/cart" className="shrink-0 rounded-lg bg-brand-500 px-3 py-1.5 text-xs">
              عرض السلة
            </Link>
          </div>
        )}
      </div>
      <a
        href={whatsappLink("السلام عليكم، أريد الاستفسار عن منتجات الجملة.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل عبر واتساب"
        className="fixed bottom-5 start-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  );
}

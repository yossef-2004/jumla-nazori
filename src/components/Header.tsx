"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "./CartProvider";
import { CartIcon, CloseIcon, MenuIcon, PhoneIcon, SearchIcon } from "./Icons";
import { SITE } from "@/data/site";

const NAV = [
  { href: "/", label: "الرئيسية" },
  { href: "/products", label: "كل المنتجات" },
  { href: "/#categories", label: "الأقسام" },
  { href: "/#wholesale", label: "الجملة" },
  { href: "/#contact", label: "تواصل معنا" },
];

export default function Header() {
  const { count } = useCart();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  function onSearch(e: React.FormEvent) {
    e.preventDefault();
    setOpen(false);
    router.push(q.trim() ? `/products?q=${encodeURIComponent(q.trim())}` : "/products");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-navy-800/10 bg-white/95 backdrop-blur">
      <div className="hidden bg-navy-900 text-xs text-white sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5">
          <span>{SITE.tagline} – باب الشرقي</span>
          <a href={`tel:${SITE.phoneIntl}`} dir="ltr" className="font-bold hover:text-brand-400">
            {SITE.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
        <button
          className="rounded-lg p-2 text-navy-900 hover:bg-slate-100 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>

        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500 text-lg font-black text-white">
            ن
          </span>
          <span className="leading-tight">
            <span className="block text-base font-black text-navy-900 sm:text-lg">
              جملة نظوري
            </span>
            <span className="hidden text-[11px] font-semibold text-slate-500 sm:block">
              للاكسسوارات الموبايل
            </span>
          </span>
        </Link>

        <nav className="mx-4 hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="rounded-lg px-3 py-2 text-sm font-bold text-navy-800 hover:bg-brand-50 hover:text-brand-600"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <form onSubmit={onSearch} className="relative ms-auto hidden max-w-xs flex-1 md:block">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ابحث عن منتج..."
            aria-label="بحث"
            className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pe-4 ps-10 text-sm outline-none focus:border-brand-500 focus:bg-white"
          />
          <button
            type="submit"
            aria-label="بحث"
            className="absolute start-3 top-1/2 -translate-y-1/2 text-slate-400"
          >
            <SearchIcon className="h-4 w-4" />
          </button>
        </form>

        <div className="ms-auto flex items-center gap-2 md:ms-0">
          <a
            href={`tel:${SITE.phoneIntl}`}
            className="hidden items-center gap-2 rounded-full border border-navy-900/15 px-4 py-2 text-sm font-bold text-navy-900 hover:bg-navy-900 hover:text-white sm:flex"
          >
            <PhoneIcon className="h-4 w-4" />
            اتصل الآن
          </a>
          <Link
            href="/cart"
            className="relative flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-bold text-white hover:bg-brand-600"
            aria-label="سلة الطلبات"
          >
            <CartIcon className="h-5 w-5" />
            <span className="hidden sm:inline">السلة</span>
            <span
              className="grid min-w-5 place-items-center rounded-full bg-white px-1 text-xs font-black text-brand-600"
              data-testid="cart-count"
            >
              {count}
            </span>
          </Link>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 pb-4 lg:hidden">
          <form onSubmit={onSearch} className="relative my-3">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ابحث عن منتج..."
              aria-label="بحث"
              className="w-full rounded-full border border-slate-200 bg-slate-50 py-2.5 pe-4 ps-10 text-sm outline-none focus:border-brand-500"
            />
            <button
              type="submit"
              aria-label="بحث"
              className="absolute start-3 top-1/2 -translate-y-1/2 text-slate-400"
            >
              <SearchIcon className="h-4 w-4" />
            </button>
          </form>
          <nav className="grid gap-1">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-bold text-navy-900 hover:bg-brand-50"
              >
                {n.label}
              </Link>
            ))}
            <a
              href={`tel:${SITE.phoneIntl}`}
              className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-3 py-3 text-sm font-bold text-white"
            >
              <PhoneIcon className="h-4 w-4" />
              اتصل الآن <span dir="ltr">{SITE.phoneDisplay}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

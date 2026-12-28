"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/data/products";
import { getCategory } from "@/data/products";
import { SITE, whatsappLink } from "@/data/site";
import { formatPrice, priceLabel } from "@/lib/format";
import { useCart } from "./CartProvider";
import { CartIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ProductView({ product }: { product: Product }) {
  const { add } = useCart();
  const router = useRouter();
  const [active, setActive] = useState(0);
  const [variant, setVariant] = useState(product.variants?.[0]?.key);
  const [qty, setQty] = useState(1);

  const v = product.variants?.find((x) => x.key === variant);
  const unit = v ? v.price : product.price;
  const cat = getCategory(product.category);

  const msg = `السلام عليكم، أريد ${qty > 1 ? "طلب" : "الاستفسار عن"} المنتج: ${product.name}${
    v ? ` (${v.label})` : ""
  }\nالكمية: ${qty}${unit != null ? `\nالسعر: ${formatPrice(unit)}` : ""}`;

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="lg:col-span-2">
        <button
          onClick={() => router.back()}
          className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-brand-600"
        >
          <span aria-hidden="true">←</span> عودة
        </button>
      </div>
      <div>
        <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <Image
            key={product.images[active]}
            src={product.images[active]}
            alt={`${product.name} – صورة ${active + 1}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={product.fit === "contain" ? "object-contain" : "object-cover"}
          />
        </div>
        {product.images.length > 1 && (
          <div className="mt-3 grid grid-cols-4 gap-3">
            {product.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`عرض الصورة ${i + 1}`}
                aria-current={i === active}
                className={`relative aspect-[3/4] overflow-hidden rounded-xl border-2 bg-white ${
                  i === active ? "border-brand-500" : "border-transparent opacity-80 hover:opacity-100"
                }`}
              >
                <Image src={src} alt="" fill sizes="120px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col">
        <Link
          href={`/products?category=${cat.id}`}
          className="w-fit rounded-full bg-navy-900 px-3 py-1 text-xs font-bold text-white"
        >
          {cat.name}
        </Link>
        <h1 className="mt-3 text-2xl font-black leading-snug sm:text-3xl">{product.name}</h1>
        <p className="mt-3 leading-8 text-slate-600">{product.description}</p>

        <div className="mt-5 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm font-bold text-slate-500">السعر</p>
          <p
            className={`text-3xl font-black ${unit == null ? "text-slate-700" : "text-brand-600"}`}
          >
            {priceLabel(unit)}
          </p>
          <p className="mt-2 inline-block rounded-full bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-700">
            ✓ متوفر بالجملة – للكميات الكبيرة تواصل معنا للسعر
          </p>

          {product.variants && (
            <div className="mt-5">
              <p className="mb-2 text-sm font-black">اختر الطول</p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((x) => (
                  <button
                    key={x.key}
                    type="button"
                    onClick={() => setVariant(x.key)}
                    aria-pressed={variant === x.key}
                    className={`rounded-xl border-2 px-4 py-2 text-sm font-bold ${
                      variant === x.key
                        ? "border-brand-500 bg-brand-50 text-brand-600"
                        : "border-slate-200 hover:border-brand-400"
                    }`}
                  >
                    {x.label} – {formatPrice(x.price)}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-5 flex items-center gap-3">
            <span className="text-sm font-black">الكمية</span>
            <div className="flex items-center overflow-hidden rounded-xl border border-slate-200">
              <button
                type="button"
                aria-label="إنقاص الكمية"
                onClick={() => setQty((n) => Math.max(1, n - 1))}
                className="h-11 w-11 text-xl font-black hover:bg-slate-100"
              >
                −
              </button>
              <input
                type="number"
                min={1}
                value={qty}
                onChange={(e) => setQty(Math.max(1, Math.min(9999, Number(e.target.value) || 1)))}
                aria-label="الكمية"
                className="h-11 w-16 border-x border-slate-200 text-center font-black outline-none"
              />
              <button
                type="button"
                aria-label="زيادة الكمية"
                onClick={() => setQty((n) => Math.min(9999, n + 1))}
                className="h-11 w-11 text-xl font-black hover:bg-slate-100"
              >
                +
              </button>
            </div>
            {unit != null && qty > 1 && (
              <span className="text-sm font-bold text-slate-500">
                = {formatPrice(unit * qty)}
              </span>
            )}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => add(product.slug, qty, variant)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-3.5 font-black text-white hover:bg-brand-600"
            >
              <CartIcon className="h-5 w-5" />
              أضف إلى السلة
            </button>
            <a
              href={whatsappLink(msg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 font-black text-white hover:bg-[#1ebe5b]"
            >
              <WhatsAppIcon />
              اطلب عبر واتساب
            </a>
          </div>
          <a
            href={`tel:${SITE.phoneIntl}`}
            className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-navy-900/20 px-5 py-3 text-sm font-bold hover:bg-navy-900 hover:text-white"
          >
            <PhoneIcon className="h-4 w-4" />
            اتصال مباشر <span dir="ltr">{SITE.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

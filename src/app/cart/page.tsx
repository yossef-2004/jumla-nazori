"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { TrashIcon, WhatsAppIcon } from "@/components/Icons";
import { SITE, whatsappLink } from "@/data/site";
import { formatPrice } from "@/lib/format";

export default function CartPage() {
  const { lines, count, total, unpriced, ready, setQty, remove, clear } = useCart();
  const [name, setName] = useState("");
  const [note, setNote] = useState("");

  function buildMessage() {
    const rows = lines.map((l, i) => {
      const title = `${l.product.name}${l.variantLabel ? ` (${l.variantLabel})` : ""}`;
      const price =
        l.unitPrice != null
          ? `${formatPrice(l.unitPrice)} للقطعة`
          : "السعر عند الطلب";
      return `${i + 1}) ${title}\n    الكمية: ${l.qty} – ${price}`;
    });
    const parts = [
      `السلام عليكم، أريد طلب المنتجات التالية من ${SITE.name}:`,
      "",
      ...rows,
      "",
      `إجمالي عدد القطع: ${count}`,
      total > 0
        ? `المجموع للمنتجات المسعّرة: ${formatPrice(total)}${
            unpriced ? ` (+ ${unpriced} منتج بسعر عند الطلب)` : ""
          }`
        : "",
      name.trim() ? `\nاسم الزبون: ${name.trim()}` : "",
      note.trim() ? `ملاحظات: ${note.trim()}` : "",
    ];
    return parts.filter((p, i, a) => !(p === "" && a[i - 1] === "")).join("\n");
  }

  if (!ready) {
    return <div className="mx-auto max-w-4xl px-4 py-20 text-center text-slate-500">جارٍ التحميل...</div>;
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <div className="mx-auto mb-5 grid h-20 w-20 place-items-center rounded-full bg-brand-50 text-4xl">🛒</div>
        <h1 className="text-2xl font-black">سلة الطلبات فارغة</h1>
        <p className="mt-2 text-slate-500">تصفح المنتجات وأضف ما تحتاجه ثم أرسل طلبك عبر واتساب.</p>
        <Link
          href="/products"
          className="mt-6 inline-block rounded-xl bg-brand-500 px-6 py-3 font-black text-white hover:bg-brand-600"
        >
          تصفح المنتجات
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-black sm:text-3xl">سلة الطلبات</h1>
        <button
          type="button"
          onClick={() => {
            if (window.confirm("هل تريد حذف جميع المنتجات من السلة؟")) clear();
          }}
          className="text-sm font-bold text-red-600 hover:underline"
        >
          إفراغ السلة
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <ul className="grid gap-3">
          {lines.map((l) => (
            <li
              key={l.key}
              className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:gap-4 sm:p-4"
            >
              <Link
                href={`/products/${l.product.slug}`}
                className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:h-32 sm:w-28"
              >
                <Image
                  src={l.product.images[0]}
                  alt={l.product.name}
                  fill
                  sizes="120px"
                  className={l.product.fit === "contain" ? "object-contain" : "object-cover"}
                />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <Link
                  href={`/products/${l.product.slug}`}
                  className="line-clamp-2 font-black leading-snug hover:text-brand-600"
                >
                  {l.product.name}
                </Link>
                {l.variantLabel && (
                  <span className="mt-1 w-fit rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold">
                    {l.variantLabel}
                  </span>
                )}
                <p className="mt-1 text-sm font-bold text-brand-600">
                  {l.unitPrice != null ? formatPrice(l.unitPrice) : "السعر عند الطلب"}
                </p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
                  <div className="flex items-center overflow-hidden rounded-xl border border-slate-200">
                    <button
                      type="button"
                      aria-label="إنقاص الكمية"
                      onClick={() => setQty(l.key, l.qty - 1)}
                      disabled={l.qty <= 1}
                      className="h-9 w-9 text-lg font-black hover:bg-slate-100 disabled:opacity-30"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min={1}
                      value={l.qty}
                      onChange={(e) => setQty(l.key, Number(e.target.value))}
                      aria-label={`كمية ${l.product.name}`}
                      className="h-9 w-14 border-x border-slate-200 text-center font-black outline-none"
                    />
                    <button
                      type="button"
                      aria-label="زيادة الكمية"
                      onClick={() => setQty(l.key, l.qty + 1)}
                      className="h-9 w-9 text-lg font-black hover:bg-slate-100"
                    >
                      +
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    {l.unitPrice != null && (
                      <span className="text-sm font-black">{formatPrice(l.unitPrice * l.qty)}</span>
                    )}
                    <button
                      type="button"
                      onClick={() => remove(l.key)}
                      aria-label={`حذف ${l.product.name}`}
                      className="grid h-9 w-9 place-items-center rounded-lg text-red-600 hover:bg-red-50"
                    >
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-28">
          <h2 className="text-lg font-black">ملخص الطلب</h2>
          <dl className="mt-4 grid gap-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-500">عدد المنتجات</dt>
              <dd className="font-bold">{lines.length}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">إجمالي القطع</dt>
              <dd className="font-bold">{count}</dd>
            </div>
            <div className="flex justify-between border-t border-slate-100 pt-3 text-base">
              <dt className="font-black">المجموع</dt>
              <dd className="font-black text-brand-600">{formatPrice(total)}</dd>
            </div>
          </dl>
          {unpriced > 0 && (
            <p className="mt-2 rounded-lg bg-amber-50 p-2 text-xs font-bold text-amber-800">
              يوجد {unpriced} منتج «السعر عند الطلب» غير محتسب في المجموع، وسيتم تأكيد سعره عبر واتساب.
            </p>
          )}

          <label className="mt-4 block text-sm font-bold">
            الاسم (اختياري)
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal outline-none focus:border-brand-500"
            />
          </label>
          <label className="mt-3 block text-sm font-bold">
            ملاحظات (اختياري)
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal outline-none focus:border-brand-500"
            />
          </label>

          <a
            href={whatsappLink(buildMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 font-black text-white hover:bg-[#1ebe5b]"
          >
            <WhatsAppIcon />
            إرسال الطلب عبر واتساب
          </a>
          <Link
            href="/products"
            className="mt-3 block text-center text-sm font-bold text-navy-800 hover:text-brand-600"
          >
            ← متابعة التسوق
          </Link>
        </aside>
      </div>
    </div>
  );
}

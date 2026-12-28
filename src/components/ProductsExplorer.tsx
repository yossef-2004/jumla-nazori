"use client";

import { useMemo, useState } from "react";
import { type CategoryId, type Product } from "@/data/products";
import { normalizeAr } from "@/lib/format";
import ProductCard from "./ProductCard";
import { SearchIcon } from "./Icons";
import { useRouter } from "next/navigation";

type Category = { id: CategoryId; name: string; blurb: string; image: string };
type Filter = "all" | "iphone" | CategoryId;
type Sort = "latest" | "price-asc" | "price-desc";

export default function ProductsExplorer({
  products,
  categories,
  initialCategory,
  initialQuery,
}: {
  products: Product[];
  categories: Category[];
  initialCategory: string;
  initialQuery: string;
}) {
  const router = useRouter();
  const iphoneCount = products.filter((p) => p.iphone).length;
  const validIds = ["all", "iphone", ...categories.map((c) => c.id)];
  const [filter, setFilter] = useState<Filter>(
    (validIds.includes(initialCategory) ? initialCategory : "all") as Filter,
  );
  const [q, setQ] = useState(initialQuery);
  const [sort, setSort] = useState<Sort>("latest");

  function syncUrl(f: Filter, query: string) {
    const params = new URLSearchParams();
    if (f !== "all") params.set("category", f);
    if (query.trim()) params.set("q", query.trim());
    const s = params.toString();
    window.history.replaceState(null, "", s ? `/products?${s}` : "/products");
  }

  const results = useMemo(() => {
    const nq = normalizeAr(q);
    const words = nq ? nq.split(" ") : [];
    let list: Product[] = products.filter((p) => {
      if (filter === "iphone" && !p.iphone) return false;
      if (filter !== "all" && filter !== "iphone" && p.category !== filter) return false;
      if (!words.length) return true;
      const hay = normalizeAr(`${p.name} ${p.description}`);
      return words.every((w) => hay.includes(w));
    });
    list = [...list];
    if (sort === "latest") list.sort((a, b) => b.order - a.order);
    else {
      const dir = sort === "price-asc" ? 1 : -1;
      list.sort((a, b) => {
        if (a.price == null && b.price == null) return 0;
        if (a.price == null) return 1;
        if (b.price == null) return -1;
        return (a.price - b.price) * dir;
      });
    }
    return list;
  }, [filter, products, q, sort]);

  const chips: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "الكل", count: products.length },
    ...categories.map((c) => ({
      id: c.id as Filter,
      label: c.name,
      count: products.filter((p) => p.category === c.id).length,
    })),
    { id: "iphone", label: "إكسسوارات الآيفون", count: iphoneCount },
  ];

  return (
    <div>
      <button
        onClick={() => router.back()}
        className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-brand-600"
      >
        ← العودة
      </button>
      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <input
              type="search"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                syncUrl(filter, e.target.value);
              }}
              placeholder="ابحث عن منتج: شاحن، كيبل، سماعة، كفر..."
              aria-label="بحث عن منتج"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pe-4 ps-11 text-sm outline-none focus:border-brand-500 focus:bg-white"
            />
            <SearchIcon className="absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            aria-label="ترتيب المنتجات"
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold outline-none focus:border-brand-500"
          >
            <option value="latest">الأحدث أولاً</option>
            <option value="price-asc">السعر: الأقل أولاً</option>
            <option value="price-desc">السعر: الأعلى أولاً</option>
          </select>
        </div>

        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
          {chips.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setFilter(c.id);
                syncUrl(c.id, q);
              }}
              aria-pressed={filter === c.id}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition ${
                filter === c.id
                  ? "border-brand-500 bg-brand-500 text-white"
                  : "border-slate-200 bg-white text-navy-800 hover:border-brand-500 hover:text-brand-600"
              }`}
            >
              {c.label}
              <span className="ms-1.5 text-xs opacity-80">({c.count})</span>
            </button>
          ))}
        </div>
      </div>

      <p className="my-4 text-sm font-bold text-slate-500" aria-live="polite">
        {results.length} منتج
      </p>

      {results.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {results.map((p, i) => (
            <ProductCard key={p.slug} product={p} priority={i < 4} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-lg font-black">لا توجد منتجات مطابقة</p>
          <p className="mt-2 text-sm text-slate-500">جرّب كلمة بحث أخرى أو اختر قسماً مختلفاً.</p>
          <button
            type="button"
            onClick={() => {
              setQ("");
              setFilter("all");
              syncUrl("all", "");
            }}
            className="mt-4 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-bold text-white"
          >
            عرض كل المنتجات
          </button>
        </div>
      )}
    </div>
  );
}

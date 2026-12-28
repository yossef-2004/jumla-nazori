import type { Metadata } from "next";
import ProductsExplorer from "@/components/ProductsExplorer";
import { getCategories, getProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "كل المنتجات",
  description: "تصفح جميع إكسسوارات الموبايل المتوفرة بالجملة: شواحن، كيبلات، سماعات وكفرات.",
};

export const revalidate = 60;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-2xl font-black sm:text-3xl">المنتجات</h1>
      <p className="mb-6 mt-1 text-sm text-slate-500">
        ابحث أو صفِّ حسب القسم، ثم أضف إلى السلة وأرسل طلبك عبر واتساب.
      </p>
      <ProductsExplorer
        key={`${sp.category ?? ""}|${sp.q ?? ""}`}
        products={products}
        categories={categories}
        initialCategory={sp.category ?? "all"}
        initialQuery={sp.q ?? ""}
      />
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ProductView from "@/components/ProductView";
import { PRODUCTS } from "@/data/products";
import {
  getCategories,
  getCategoryById,
  getProductBySlug,
  getProducts,
} from "@/lib/catalog";

export const revalidate = 60;

export async function generateStaticParams() {
  const products = await getProducts();
  return (products.length ? products : PRODUCTS).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProductBySlug(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.description,
    openGraph: { images: [p.images[0]] },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, products] = await Promise.all([
    getProductBySlug(slug),
    getProducts(),
  ]);
  if (!product) notFound();

  const cat = (await getCategoryById(product.category)) ?? (await getCategories())[0];
  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .sort((a, b) => b.order - a.order)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <nav className="mb-5 flex flex-wrap items-center gap-2 text-sm text-slate-500" aria-label="مسار التنقل">
        <Link href="/" className="hover:text-brand-600">الرئيسية</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-brand-600">المنتجات</Link>
        <span>/</span>
        <Link href={`/products?category=${cat.id}`} className="hover:text-brand-600">
          {cat.name}
        </Link>
      </nav>

      <ProductView product={product} />

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-5 text-xl font-black sm:text-2xl">منتجات أخرى من {cat.name}</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

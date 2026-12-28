import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { getCategory } from "@/data/products";
import { whatsappLink } from "@/data/site";
import { priceLabel } from "@/lib/format";
import AddToCartButton from "./AddToCartButton";
import { WhatsAppIcon } from "./Icons";

export default function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const hasVariants = !!product.variants;
  const msg = `السلام عليكم، أريد الاستفسار عن المنتج: ${product.name}${
    product.price != null ? ` (${priceLabel(product.price, hasVariants)})` : ""
  }`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[3/4] overflow-hidden bg-slate-100"
        aria-label={product.name}
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className={`transition duration-500 group-hover:scale-[1.03] ${
            product.fit === "contain" ? "object-contain" : "object-cover"
          }`}
        />
        <span className="absolute start-2 top-2 rounded-full bg-navy-900/90 px-2.5 py-1 text-[11px] font-bold text-white">
          {getCategory(product.category).name}
        </span>
        {product.images.length > 1 && (
          <span className="absolute bottom-2 end-2 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-bold text-navy-900">
            {product.images.length} صور
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <Link href={`/products/${product.slug}`}>
          <h3 className="line-clamp-2 min-h-[2.8em] text-sm font-black leading-snug text-navy-900 hover:text-brand-600 sm:text-base">
            {product.name}
          </h3>
        </Link>
        <p className="line-clamp-2 text-xs leading-5 text-slate-500 sm:text-[13px]">
          {product.description}
        </p>

        <div className="mt-auto pt-1">
          <p
            className={`text-base font-black sm:text-lg ${
              product.price == null ? "text-slate-600" : "text-brand-600"
            }`}
          >
            {priceLabel(product.price, hasVariants)}
          </p>
          <p className="mt-0.5 text-[11px] font-bold text-emerald-700">✓ متوفر بالجملة</p>
        </div>

        <div className="grid gap-2">
          {hasVariants ? (
            <Link
              href={`/products/${product.slug}`}
              className="rounded-xl bg-navy-900 px-4 py-2.5 text-center text-sm font-bold text-white hover:bg-brand-600"
            >
              اختر الطول والكمية
            </Link>
          ) : (
            <AddToCartButton slug={product.slug} />
          )}
          <a
            href={whatsappLink(msg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#25D366] px-4 py-2 text-sm font-bold text-[#128C7E] hover:bg-[#25D366] hover:text-white"
          >
            <WhatsAppIcon className="h-4 w-4" />
            استفسار واتساب
          </a>
        </div>
      </div>
    </article>
  );
}

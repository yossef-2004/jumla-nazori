"use client";

import { useCart } from "./CartProvider";
import { CartIcon } from "./Icons";

export default function AddToCartButton({
  slug,
  variant,
  qty = 1,
  className = "",
  label = "أضف للسلة",
}: {
  slug: string;
  variant?: string;
  qty?: number;
  className?: string;
  label?: string;
}) {
  const { add } = useCart();
  return (
    <button
      type="button"
      onClick={() => add(slug, qty, variant)}
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-600 active:scale-[0.98] ${className}`}
    >
      <CartIcon className="h-4 w-4" />
      {label}
    </button>
  );
}

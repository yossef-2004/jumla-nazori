export function formatPrice(n: number) {
  return `${n.toLocaleString("en-US")} دينار`;
}

export function priceLabel(price: number | null, hasVariants = false) {
  if (price == null) return "السعر عند الطلب";
  return hasVariants ? `يبدأ من ${formatPrice(price)}` : formatPrice(price);
}

/** توحيد النص العربي للبحث (إزالة التشكيل وتوحيد الألف والياء والتاء المربوطة) */
export function normalizeAr(s: string) {
  return s
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0640]/g, "")
    .replace(/[إأآا]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/\s+/g, " ")
    .trim();
}

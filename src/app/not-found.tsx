import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-6xl font-black text-brand-500">404</p>
      <h1 className="mt-4 text-2xl font-black">الصفحة غير موجودة</h1>
      <p className="mt-2 text-slate-500">ربما تم نقل المنتج أو أن الرابط غير صحيح.</p>
      <Link
        href="/products"
        className="mt-6 inline-block rounded-xl bg-brand-500 px-6 py-3 font-black text-white"
      >
        تصفح المنتجات
      </Link>
    </div>
  );
}

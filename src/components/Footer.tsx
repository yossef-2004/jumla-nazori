import Link from "next/link";
import { SITE, whatsappLink } from "@/data/site";
import { CATEGORIES } from "@/data/products";
import {
  FacebookIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "./Icons";

export default function Footer() {
  return (
    <footer className="mt-20 bg-navy-900 text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500 text-lg font-black text-white">
              ن
            </span>
            <span className="text-lg font-black text-white">جملة نظوري</span>
          </div>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            {SITE.name} – {SITE.tagline}.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={SITE.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="فيسبوك"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-brand-500"
            >
              <FacebookIcon />
            </a>
            <a
              href={SITE.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="تيك توك"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-brand-500"
            >
              <TikTokIcon />
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="واتساب"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-brand-500"
            >
              <WhatsAppIcon />
            </a>
            <a
              href={`mailto:${SITE.email}`}
              aria-label="البريد الإلكتروني"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-brand-500"
            >
              <MailIcon />
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-black text-white">الأقسام</h3>
          <ul className="grid gap-2 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link href={`/products?category=${c.id}`} className="hover:text-brand-400">
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/products?category=iphone" className="hover:text-brand-400">
                إكسسوارات الآيفون
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-black text-white">روابط سريعة</h3>
          <ul className="grid gap-2 text-sm">
            <li><Link href="/" className="hover:text-brand-400">الرئيسية</Link></li>
            <li><Link href="/products" className="hover:text-brand-400">كل المنتجات</Link></li>
            <li><Link href="/cart" className="hover:text-brand-400">سلة الطلبات</Link></li>
            <li><Link href="/#wholesale" className="hover:text-brand-400">منتجات الجملة</Link></li>
            <li><Link href="/#contact" className="hover:text-brand-400">معلومات المحل</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-black text-white">تواصل معنا</h3>
          <ul className="grid gap-3 text-sm">
            <li className="flex items-center gap-2">
              <PhoneIcon className="h-4 w-4 shrink-0 text-brand-400" />
              <a href={`tel:${SITE.phoneIntl}`} dir="ltr" className="hover:text-brand-400">
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MailIcon className="h-4 w-4 shrink-0 text-brand-400" />
              <a href={`mailto:${SITE.email}`} className="break-all hover:text-brand-400">
                {SITE.email}
              </a>
            </li>
            <li className="flex gap-2">
              <PinIcon className="mt-1 h-4 w-4 shrink-0 text-brand-400" />
              <a
                href={SITE.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="leading-6 hover:text-brand-400"
              >
                {SITE.address}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {SITE.name} – بغداد، العراق
      </div>
    </footer>
  );
}

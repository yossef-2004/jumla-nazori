import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import {
  FacebookIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import {
  categoryCountOf,
  getCategories,
  getProducts,
  iphoneCountOf,
  latestOf,
} from "@/lib/catalog";
import { SITE, whatsappLink } from "@/data/site";

export const revalidate = 60;

const HERO_IMAGES = ["015", "019", "003", "034"];

function SectionTitle({
  title,
  sub,
  href,
  light,
}: {
  title: string;
  sub?: string;
  href?: string;
  light?: boolean;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <h2 className={`text-2xl font-black sm:text-3xl ${light ? "text-white" : ""}`}>{title}</h2>
        {sub && (
          <p className={`mt-1 text-sm ${light ? "text-slate-300" : "text-slate-500"}`}>{sub}</p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className={`shrink-0 text-sm font-black hover:underline ${
            light ? "text-brand-400" : "text-brand-600"
          }`}
        >
          عرض الكل ←
        </Link>
      )}
    </div>
  );
}

export default async function HomePage() {
  const [PRODUCTS, CATEGORIES] = await Promise.all([getProducts(), getCategories()]);
  const latest = latestOf(PRODUCTS).slice(0, 8);
  const latestSlugs = new Set(latest.map((p) => p.slug));
  const featured = PRODUCTS.filter((p) => p.featured && !latestSlugs.has(p.slug)).slice(0, 6);
  const featuredSlugs = new Set(featured.map((p) => p.slug));
  const wholesale = PRODUCTS.filter(
    (p) => p.price != null && !latestSlugs.has(p.slug) && !featuredSlugs.has(p.slug),
  )
    .sort((a, b) => (a.price ?? 0) - (b.price ?? 0))
    .slice(0, 4);

  const cats = [
    ...CATEGORIES.map((c) => ({
      href: `/products?category=${c.id}`,
      name: c.name,
      blurb: c.blurb,
      image: c.image,
      count: categoryCountOf(PRODUCTS, c.id),
    })),
    {
      href: "/products?category=iphone",
      name: "إكسسوارات الآيفون",
      blurb: "شواحن وكيبلات وتوصيلات وكفرات مخصصة للآيفون",
      image: "044",
      count: iphoneCountOf(PRODUCTS),
    },
  ];

  return (
    <>
      {/* HERO */}
      <section className="hero-bg text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:py-16">
          <div>
            <span className="inline-block rounded-full bg-brand-500/20 px-4 py-1.5 text-sm font-bold text-brand-400 ring-1 ring-brand-500/40">
              بغداد – باب الشرقي
            </span>
            <h1 className="mt-5 text-3xl font-black leading-tight sm:text-5xl sm:leading-[1.2]">
              جملة نظوري <br />
              <span className="text-brand-400">للاكسسوارات الموبايل</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">
              شواحن وكيبلات وسماعات وكفرات وإكسسوارات موبايل بالجملة. شاهد المنتجات بصورها
              الحقيقية وأسعارها، وأرسل طلبك مباشرة عبر واتساب.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="rounded-xl bg-brand-500 px-7 py-3.5 font-black text-white shadow-lg shadow-brand-500/30 hover:bg-brand-600"
              >
                تصفح المنتجات
              </Link>
              <a
                href={whatsappLink("السلام عليكم، أريد الاستفسار عن منتجات الجملة.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-6 py-3.5 font-black text-white ring-1 ring-white/30 hover:bg-white/20"
              >
                <WhatsAppIcon />
                واتساب
              </a>
              <a
                href={`tel:${SITE.phoneIntl}`}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3.5 font-black text-white ring-1 ring-white/30 hover:bg-white/10"
              >
                <PhoneIcon className="h-5 w-5" />
                <span dir="ltr">{SITE.phoneDisplay}</span>
              </a>
            </div>
            <dl className="mt-9 grid max-w-md grid-cols-3 gap-4 text-center">
              <div className="rounded-2xl bg-white/10 p-3">
                <dt className="text-xs text-slate-300">منتج</dt>
                <dd className="text-2xl font-black">{PRODUCTS.length}</dd>
              </div>
              <div className="rounded-2xl bg-white/10 p-3">
                <dt className="text-xs text-slate-300">قسم</dt>
                <dd className="text-2xl font-black">{CATEGORIES.length}</dd>
              </div>
              <div className="rounded-2xl bg-white/10 p-3">
                <dt className="text-xs text-slate-300">طلب عبر</dt>
                <dd className="text-2xl font-black">واتساب</dd>
              </div>
            </dl>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {HERO_IMAGES.map((n, i) => (
              <div
                key={n}
                className={`relative aspect-[3/4] overflow-hidden rounded-3xl bg-white/10 shadow-2xl ring-1 ring-white/20 ${
                  i % 2 === 1 ? "mt-6" : ""
                }`}
              >
                <Image
                  src={`/images/products/${n}.jpg`}
                  alt="منتج من جملة نظوري"
                  fill
                  priority
                  sizes="(max-width: 1024px) 45vw, 25vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="mx-auto -mt-6 max-w-7xl px-4">
        <div className="grid grid-cols-2 gap-3 rounded-2xl bg-white p-4 shadow-lg ring-1 ring-slate-200 md:grid-cols-4">
          {[
            ["📦", "بيع بالجملة", "للكميات تواصل معنا"],
            ["💬", "اطلب عبر واتساب", "سلة تُرسل بنقرة"],
            ["🏷️", "أسعار واضحة", "كما في إعلانات المحل"],
            ["📍", "باب الشرقي – بغداد", "داخل مجمع النجاح"],
          ].map(([icon, t, s]) => (
            <div key={t} className="flex items-center gap-3 p-2">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-xl">
                {icon}
              </span>
              <div>
                <p className="text-sm font-black">{t}</p>
                <p className="text-xs text-slate-500">{s}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="mx-auto mt-16 max-w-7xl px-4">
        <SectionTitle title="تسوّق حسب القسم" sub="الأقسام المتوفرة فعلياً في المحل" href="/products" />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {cats.map((c) => (
            <Link
              key={c.name}
              href={c.href}
              className="group relative isolate flex aspect-[4/3] items-end overflow-hidden rounded-2xl bg-navy-900 sm:aspect-[16/10]"
            >
              <Image
                src={`/images/products/${c.image}.jpg`}
                alt={c.name}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="-z-10 object-cover opacity-90 transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-900 via-navy-900/50 to-transparent" />
              <div className="w-full p-3 text-white sm:p-5">
                <h3 className="text-sm font-black sm:text-xl">{c.name}</h3>
                <p className="mt-1 hidden text-xs text-slate-200 sm:block">{c.blurb}</p>
                <span className="mt-1 inline-block rounded-full bg-brand-500 px-2.5 py-0.5 text-[11px] font-bold sm:mt-2">
                  {c.count} منتج
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* LATEST */}
      <section id="latest" className="mx-auto mt-16 max-w-7xl px-4">
        <SectionTitle title="أحدث المنتجات" sub="آخر ما أُضيف إلى المحل" href="/products" />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {latest.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* WHOLESALE */}
      <section id="wholesale" className="hero-bg mt-16 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 grid items-center gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="rounded-full bg-brand-500 px-3 py-1 text-xs font-black">منتجات الجملة</span>
              <h2 className="mt-3 text-2xl font-black sm:text-4xl">اشترِ بالجملة بأفضل التعاون</h2>
              <p className="mt-3 max-w-2xl leading-8 text-slate-200">
                المحل متخصص ببيع إكسسوارات الموبايل بالجملة. أضف المنتجات التي تريدها بالكميات
                المطلوبة إلى السلة وأرسلها عبر واتساب، وسنؤكد لك السعر والتوفر للكميات الكبيرة.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a
                href={whatsappLink("السلام عليكم، أريد معرفة أسعار الجملة للكميات.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 font-black"
              >
                <WhatsAppIcon />
                اسأل عن سعر الجملة
              </a>
              <Link
                href="/products"
                className="rounded-xl bg-white/10 px-6 py-3.5 font-black ring-1 ring-white/30 hover:bg-white/20"
              >
                كل المنتجات
              </Link>
            </div>
          </div>
          <p className="mb-4 text-sm font-bold text-brand-400">أسعار اقتصادية مناسبة للكميات:</p>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {wholesale.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section id="featured" className="mx-auto mt-16 max-w-7xl px-4">
        <SectionTitle title="المنتجات المميزة" sub="اختيارات من المحل" href="/products" />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto mt-20 max-w-7xl px-4">
        <SectionTitle title="معلومات المحل والتواصل" sub="زرنا في بغداد أو اطلب أونلاين" />
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <div className="relative min-h-72 overflow-hidden rounded-3xl bg-navy-900 lg:min-h-full">
            <Image
              src="/images/products/033.jpg"
              alt="رفوف المحل مليئة بالشواحن"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-900 to-transparent p-6 pt-20 text-white">
              <p className="text-xl font-black">{SITE.name}</p>
              <p className="text-sm text-slate-200">{SITE.tagline}</p>
            </div>
          </div>

          <div className="grid gap-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-7">
            <div className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <PinIcon />
              </span>
              <div>
                <h3 className="font-black">العنوان</h3>
                <p className="mt-1 text-sm leading-7 text-slate-600">{SITE.address}</p>
                <a
                  href={SITE.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-black text-white hover:bg-brand-600"
                >
                  <PinIcon className="h-4 w-4" />
                  افتح الموقع على الخريطة
                </a>
              </div>
            </div>

            <hr className="border-slate-100" />

            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={`tel:${SITE.phoneIntl}`}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 p-4 hover:border-brand-500"
              >
                <PhoneIcon className="h-6 w-6 text-brand-600" />
                <span>
                  <span className="block text-xs text-slate-500">اتصال مباشر</span>
                  <span className="font-black" dir="ltr">{SITE.phoneDisplay}</span>
                </span>
              </a>
              <a
                href={whatsappLink("السلام عليكم، أريد الاستفسار.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-slate-200 p-4 hover:border-[#25D366]"
              >
                <WhatsAppIcon className="h-6 w-6 text-[#25D366]" />
                <span>
                  <span className="block text-xs text-slate-500">واتساب</span>
                  <span className="font-black" dir="ltr">{SITE.phoneDisplay}</span>
                </span>
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 p-4 hover:border-brand-500 sm:col-span-2"
              >
                <MailIcon className="h-6 w-6 text-brand-600" />
                <span className="min-w-0">
                  <span className="block text-xs text-slate-500">البريد الإلكتروني</span>
                  <span className="break-all font-black">{SITE.email}</span>
                </span>
              </a>
            </div>

            <div>
              <h3 className="mb-3 font-black">تابعنا على</h3>
              <div className="flex flex-wrap gap-3">
                <a
                  href={SITE.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1877F2] px-5 py-3 text-sm font-black text-white hover:opacity-90"
                >
                  <FacebookIcon />
                  فيسبوك
                </a>
                <a
                  href={SITE.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-black px-5 py-3 text-sm font-black text-white hover:opacity-90"
                >
                  <TikTokIcon />
                  تيك توك
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

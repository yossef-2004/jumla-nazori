// جميع المنتجات والأسعار مأخوذة حرفياً من صور المحل (مجلد Google Drive).
// price = null  ->  «السعر عند الطلب» (لا يوجد سعر ظاهر في صورة المنتج).

export type CategoryId = "covers" | "chargers" | "cables" | "headphones" | "misc";

export type Variant = { key: string; label: string; price: number };

export type Product = {
  slug: string;
  name: string;
  description: string;
  price: number | null;
  variants?: Variant[];
  images: string[];
  category: CategoryId;
  iphone?: boolean;
  featured?: boolean;
  /** يُستعمل لترتيب «الأحدث» (رقم آخر صورة في المجلد) */
  order: number;
  fit?: "cover" | "contain";
};

export const CATEGORIES: {
  id: CategoryId;
  name: string;
  blurb: string;
  image: string;
}[] = [
  {
    id: "covers",
    name: "أغطية وحمايات الموبايل",
    blurb: "كفرات بتصاميم متنوعة ولاصق حماية للشاشة",
    image: "026",
  },
  {
    id: "chargers",
    name: "الشواحن ورؤوس الشحن",
    blurb: "رؤوس شحن وشواحن سريعة بقدرات مختلفة",
    image: "046",
  },
  {
    id: "cables",
    name: "الكيبلات والتوصيلات",
    blurb: "كيبلات شحن وتوصيلات وأسلاك",
    image: "050",
  },
  {
    id: "headphones",
    name: "السماعات",
    blurb: "سماعات سلكية ولاسلكية وإيربود",
    image: "032",
  },
  {
    id: "misc",
    name: "إكسسوارات متنوعة",
    blurb: "مبرّد موبايل وساعة سمارت",
    image: "043",
  },
];

const img = (...nums: string[]) => nums.map((n) => `/images/products/${n}.jpg`);

export const PRODUCTS: Product[] = [
  {
    slug: "pubg-surround-earphone",
    name: "سماعة تايبسي محيطي بوبجي",
    description:
      "سماعة ألعاب بصوت محيطي ومايك، بمنفذ Type-C (تايبسي)، مخصصة لألعاب مثل ببجي.",
    price: 6000,
    images: img("003"),
    category: "headphones",
    featured: true,
    order: 3,
  },
  {
    slug: "pd-charger-45w",
    name: "راس شحن PD تايبسي 45 واط",
    description: "راس شحن PD بمنفذ Type-C بقدرة 45 واط للشحن السريع.",
    price: 3000,
    images: img("004"),
    category: "chargers",
    order: 4,
  },
  {
    slug: "charger-kit-120w",
    name: "شاحنة 120 واط (تايبسي / ايفون / جلكسي)",
    description:
      "طقم شحن سريع 120 واط يشمل راس الشحن مع كيبل، مناسب لأجهزة تايبسي وآيفون وجلكسي.",
    price: 2500,
    images: img("005"),
    category: "chargers",
    order: 5,
  },
  {
    slug: "charger-20w-warranty",
    name: "راس شحن 20 واط درجة اولى ضمان",
    description: "راس شحن 20 واط بمنفذ USB-C مناسب للآيفون، درجة أولى مع ضمان.",
    price: 3500,
    images: img("006"),
    category: "chargers",
    iphone: true,
    order: 6,
  },
  {
    slug: "neepho-radiator-cooler",
    name: "مبرّد موبايل Neepho Radiator NP-C01",
    description:
      "مبرّد موبايل 2 في 1 بتثبيت مغناطيسي أو بالكلبس، مخصص لتبريد الجهاز أثناء الألعاب.",
    price: 9000,
    images: img("007"),
    category: "misc",
    featured: true,
    order: 7,
    fit: "contain",
  },
  {
    slug: "vendens-data-cable",
    name: "كيبل شحن ماركة فين-دينس",
    description: "كيبل شحن وبيانات 2.4 أمبير، مناسب لأجهزة آيفون وتايبسي وجلكسي.",
    price: 1000,
    images: img("008"),
    category: "cables",
    order: 8,
  },
  {
    slug: "light-cable-4in1",
    name: "كيبل شحن ضوئي 4 في 1",
    description: "كيبل شحن بإضاءة بتصميم 4 في 1، بتغليف ملوّن أنيق.",
    price: 2000,
    images: img("009"),
    category: "cables",
    order: 9,
  },
  {
    slug: "led-charging-cable",
    name: "كيبل شحن LED (ايفون / تايبسي / كلكسي)",
    description: "كيبل شحن بإضاءة LED، يتوفر لأجهزة آيفون وتايبسي وجلكسي.",
    price: 1750,
    images: img("010"),
    category: "cables",
    order: 10,
  },
  {
    slug: "typec-aux-cable",
    name: "اواكس تايبسي",
    description: "كيبل AUX بمنفذ Type-C لتوصيل الهاتف بالسماعات أو سيارة.",
    price: 1500,
    images: img("011"),
    category: "cables",
    order: 11,
  },
  {
    slug: "senya-typec-cable",
    name: "كيبل شحن تايبسي سينيا",
    description: "كيبل شحن Type-C من ماركة سينيا، يتوفر بلونين.",
    price: 1750,
    images: img("012"),
    category: "cables",
    order: 12,
  },
  {
    slug: "bufo-charger-25w",
    name: "راس شحن ماركة بوفو 25 واط",
    description: "راس شحن 25 واط من ماركة BUFO يدعم PD وتقنية GaN.",
    price: 4000,
    images: img("015"),
    category: "chargers",
    order: 15,
  },
  {
    slug: "clear-screen-protector",
    name: "لاصق شفاف اصلي (حماية شاشة)",
    description:
      "لاصق شاشة HD Glass شفاف. يتوفر لآيفون من 11 Pro Max إلى 17 Pro Max، ولسامسونج S24 Ultra وS25 Ultra وS26 Ultra.",
    price: 2500,
    images: img("016"),
    category: "covers",
    order: 16,
  },
  {
    slug: "doll-figure-cases",
    name: "كفرات بتصميم شخصيات – سلسلة PHONE",
    description:
      "كفرات آيفون بتصميم شخصيات مميزة بألوان متعددة. تتوفر لموديلات 11 Pro Max إلى 17 Pro Max، وآيفون 13 عادي.",
    price: 1500,
    images: img("019", "020", "017", "018"),
    category: "covers",
    iphone: true,
    featured: true,
    order: 20,
  },
  {
    slug: "cat-case-3d",
    name: "كفر قطة ثلاثي الأبعاد",
    description:
      "كفر بتصميم قطة بألوان وردي وبنفسجي وأسود. يتوفر لموديلات 11 Pro Max إلى 16 Pro Max، وآيفون 13 و11 عادي.",
    price: 2750,
    images: img("021", "022"),
    category: "covers",
    iphone: true,
    order: 22,
  },
  {
    slug: "cat-case-pompom",
    name: "كفر قطة سيليكون مع بوم بوم",
    description:
      "كفر سيليكون بتصميم قطة مع كرة ناعمة (بوم بوم) بألوان وردي وأزرق وأسود وأبيض. يتوفر لموديلات 11 Pro Max إلى 17 Pro Max.",
    price: 3500,
    images: img("023"),
    category: "covers",
    iphone: true,
    order: 23,
  },
  {
    slug: "magnetic-clear-case",
    name: "كفر شفاف مغناطيسي بحماية للكاميرا",
    description:
      "كفر شفاف ملوّن بحلقة مغناطيسية وزوايا مقوّاة وغطاء منزلق للكاميرا. يتوفر بألوان: شفاف، رمادي، بنفسجي، وردي، برتقالي وأزرق.",
    price: null,
    images: img("025", "024", "026", "027"),
    category: "covers",
    iphone: true,
    featured: true,
    order: 27,
  },
  {
    slug: "card-holder-case",
    name: "كفر جلد مع جيب للبطاقات",
    description: "كفر بخلفية جلدية مع جيب لحفظ البطاقات، بعلبة أنيقة.",
    price: null,
    images: img("028"),
    category: "covers",
    order: 28,
  },
  {
    slug: "earphone-first-grade",
    name: "سماعة اصلي درجة اولى",
    description: "سماعة سلكية أصلية درجة أولى من ماركة سينيا بصوت موسيقي واضح.",
    price: 1250,
    images: img("029"),
    category: "headphones",
    order: 29,
  },
  {
    slug: "zinuo-charger-iphone",
    name: "شاحنة اصلي درجة اولى (ايفون فقط)",
    description: "شاحنة أصلية درجة أولى للشحن السريع، مخصصة للآيفون فقط.",
    price: 4000,
    images: img("030"),
    category: "chargers",
    iphone: true,
    order: 30,
  },
  {
    slug: "charger-20w-original",
    name: "راس شحن 20 واط اصلي ضمان",
    description: "راس شحن 20 واط أصلي مع ضمان.",
    price: 3500,
    images: img("031"),
    category: "chargers",
    order: 31,
  },
  {
    slug: "neckband-voice-changer",
    name: "سماعة طوق رقبة مغيّر أصوات",
    description: "سماعة بلوتوث بطوق رقبة مع خاصية تغيير الأصوات (Voice Change).",
    price: 5000,
    images: img("032"),
    category: "headphones",
    featured: true,
    order: 32,
  },
  {
    slug: "charger-typec-first-grade",
    name: "شاحنة درجة اولى تايبسي",
    description: "شاحنة شحن سريع 20 واط بمنفذ Type-C، درجة أولى.",
    price: 3000,
    images: img("033"),
    category: "chargers",
    order: 33,
  },
  {
    slug: "senya-typec-to-typec",
    name: "كيبل شحن تايبسي – تايبسي سينيا (ضمان)",
    description: "كيبل شحن Type-C إلى Type-C من ماركة سينيا، درجة أولى مع ضمان، بقدرة 60 واط.",
    price: 2500,
    images: img("034"),
    category: "cables",
    featured: true,
    order: 34,
  },
  {
    slug: "senya-charger-35w-typec",
    name: "شاحنة اصلي اولى 35 واط تايبسي",
    description: "شاحنة Quick Charger بقدرة 35 واط ودعم PD بمنفذ Type-C، من ماركة سينيا.",
    price: 5000,
    images: img("035"),
    category: "chargers",
    order: 35,
  },
  {
    slug: "senya-charger-35w-iphone",
    name: "شاحنة ايفون 35 واط",
    description: "شاحنة Quick Charger بقدرة 35 واط مخصصة للآيفون، من ماركة سينيا.",
    price: 5000,
    images: img("036"),
    category: "chargers",
    iphone: true,
    order: 36,
  },
  {
    slug: "cat6-lan-wire",
    name: "واير نانو (كيبل إنترنت CAT6)",
    description: "كيبل شبكة CAT6 يتوفر بأطوال 30 و40 و50 متراً. اختر الطول المناسب.",
    price: 5500,
    variants: [
      { key: "30", label: "30 متر", price: 5500 },
      { key: "40", label: "40 متر", price: 7500 },
      { key: "50", label: "50 متر", price: 9000 },
    ],
    images: img("037"),
    category: "cables",
    order: 37,
  },
  {
    slug: "earbuds-with-display",
    name: "ايربود شاشة عادي",
    description: "سماعة إيربود لاسلكية بعلبة شحن مع شاشة عرض، تدعم خاصية ANC/ENC.",
    price: 4000,
    images: img("038"),
    category: "headphones",
    order: 38,
  },
  {
    slug: "dual-port-charger-45w",
    name: "شاحنة ثنائية تايبسي شحن سريع 45 واط",
    description: "شاحنة PD بقدرة 45 واط بمنفذين Type-C مع كيبل، شحن سريع مع ضمان.",
    price: 4000,
    images: img("039"),
    category: "chargers",
    featured: true,
    order: 39,
  },
  {
    slug: "iphone-dual-adapter",
    name: "توصالة ايفون مزدوجة (سماعة وشحن)",
    description: "توصيلة آيفون مزدوجة تتيح استخدام السماعة والشحن في الوقت نفسه.",
    price: 1500,
    images: img("040"),
    category: "cables",
    iphone: true,
    order: 40,
  },
  {
    slug: "typec-headphone-adapter",
    name: "توصالة تايبسي درجة اولى",
    description: "توصيلة Type-C إلى مدخل السماعة، درجة أولى.",
    price: 1000,
    images: img("041"),
    category: "cables",
    order: 41,
  },
  {
    slug: "typec-dual-adapter",
    name: "توصالة تايبسي مزدوجة",
    description: "توصيلة Type-C مزدوجة (Type-C Adapter) للشحن والصوت.",
    price: 2000,
    images: img("042"),
    category: "cables",
    order: 42,
  },
  {
    slug: "smart-watch-7in1",
    name: "ساعة سمارت 7 سيري مع سبيكر مايك",
    description: "طقم 7 في 1: ساعة سمارت (Series 7) مع سبيكر ومايك.",
    price: 10000,
    images: img("043"),
    category: "misc",
    featured: true,
    order: 43,
  },
  {
    slug: "iphone-charging-cable",
    name: "كيبل شحن ايفون",
    description: "كيبل شحن Lightning للآيفون من ماركة سينيا، يتوفر بلونين.",
    price: 750,
    images: img("044"),
    category: "cables",
    iphone: true,
    order: 44,
  },
  {
    slug: "typec-cable-first-grade",
    name: "كيبل شحن درجة اولى تايبسي",
    description: "كيبل شحن سريع Type-C من ماركة سينيا درجة أولى، يتوفر بلونين.",
    price: 750,
    images: img("045"),
    category: "cables",
    order: 45,
  },
  {
    slug: "oraimo-charger-warranty",
    name: "شاحنة ضمان عين الفهد تايبسي",
    description: "شاحنة GaN سريعة بمنفذ Type-C من ماركة oraimo مع ضمان عين الفهد.",
    price: 7000,
    images: img("046"),
    category: "chargers",
    featured: true,
    order: 46,
  },
  {
    slug: "iphone-single-adapter",
    name: "توصالة ايفون فردية",
    description: "توصيلة Lightning إلى مدخل السماعة 3.5 ملم للآيفون.",
    price: 750,
    images: img("047"),
    category: "cables",
    iphone: true,
    order: 47,
  },
  {
    slug: "earbuds-regular-red",
    name: "ايربود عادي (علبة حمراء)",
    description: "سماعة إيربود لاسلكية عادية بعلبة شحن وتحكم باللمس.",
    price: 3500,
    images: img("048"),
    category: "headphones",
    order: 48,
  },
  {
    slug: "earbuds-regular-blue",
    name: "ايربود عادي (علبة زرقاء)",
    description: "سماعة إيربود لاسلكية عادية بعلبة شحن وتحكم باللمس.",
    price: 3500,
    images: img("049"),
    category: "headphones",
    order: 49,
  },
  {
    slug: "senya-multi-cable-2in1",
    name: "كيبل شحن متعدد 2IN1 سينيا (ايفون + تايبسي)",
    description: "كيبل شحن متعدد 2 في 1 من ماركة سينيا يجمع منفذ الآيفون والتايبسي، بقدرة 66 واط.",
    price: 2250,
    images: img("050"),
    category: "cables",
    iphone: true,
    order: 50,
  },
];

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getCategory(id: CategoryId) {
  return CATEGORIES.find((c) => c.id === id)!;
}

export function categoryCount(id: CategoryId) {
  return PRODUCTS.filter((p) => p.category === id).length;
}

export const IPHONE_COUNT = PRODUCTS.filter((p) => p.iphone).length;

export const LATEST = [...PRODUCTS].sort((a, b) => b.order - a.order);

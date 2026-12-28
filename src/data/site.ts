export const SITE = {
  name: "جملة نظوري للاكسسوارات الموبايل",
  shortName: "جملة نظوري",
  tagline: "إكسسوارات الموبايل بالجملة في بغداد",
  phoneDisplay: "0771 384 3027",
  phoneIntl: "+9647713843027",
  whatsappNumber: "9647713843027",
  email: "muntadhernajah077@gmail.com",
  facebook: "https://www.facebook.com/share/1A3eWbWeWT/",
  tiktok: "https://www.tiktok.com/@nadhoriaccessories",
  mapUrl:
    "https://www.bing.com/maps/search?q=33.328049%2C44.408268&cp=33.328049~44.408268&lvl=16",
  address:
    "بغداد – باب الشرقي، داخل مجمع النجاح، الباب الأمامي، والباب الخلفي من شارع الخيام، مجاور مطعم بن زويد، مجموعة حيدر الحرية.",
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

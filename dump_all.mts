
const paths = [
  "C:\Users\yosse\Downloads\10 مواقع\زورو للالكترونيات - Zoro Electronics/src/data/products.ts",
  "C:\Users\yosse\Downloads\10 مواقع\جملة نظوري للاكسسوارات الموبايل/src/data/products.ts",
];
for (const p of paths) {
  const m = await import(p);
  console.log(JSON.stringify({ [p]: { CATEGORIES: m.CATEGORIES, PRODUCTS: m.PRODUCTS } }));
}

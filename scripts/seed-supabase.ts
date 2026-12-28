import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { CATEGORIES, PRODUCTS } from "../src/data/products";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function loadEnvLocal() {
  try {
    const raw = readFileSync(join(root, ".env.local"), "utf8");
    for (const line of raw.split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (!m) continue;
      if (!process.env[m[1]]) process.env[m[1]] = m[2];
    }
  } catch {
    /* optional */
  }
}

loadEnvLocal();

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error("Need NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY");
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const { error: catError } = await supabase.from("nazori_categories").upsert(
  CATEGORIES.map((c) => ({
    id: c.id,
    name: c.name,
    blurb: c.blurb,
    image: c.image,
  })),
  { onConflict: "id" },
);

if (catError) {
  console.error("categories:", catError.message);
  process.exit(1);
}

const { error: prodError } = await supabase.from("nazori_products").upsert(
  PRODUCTS.map((p) => ({
    slug: p.slug,
    name: p.name,
    description: p.description,
    price: p.price,
    variants: p.variants ?? null,
    images: p.images,
    category: p.category,
    iphone: Boolean(p.iphone),
    featured: Boolean(p.featured),
    sort_order: p.order,
    fit: p.fit ?? null,
  })),
  { onConflict: "slug" },
);

if (prodError) {
  console.error("products:", prodError.message);
  process.exit(1);
}

console.log(`Seeded ${CATEGORIES.length} categories and ${PRODUCTS.length} products`);

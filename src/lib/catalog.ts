import {
  CATEGORIES,
  PRODUCTS,
  type CategoryId,
  type Product,
  type Variant,
} from "@/data/products";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";

type CategoryRow = {
  id: string;
  name: string;
  blurb: string;
  image: string;
};

type ProductRow = {
  slug: string;
  name: string;
  description: string;
  price: number | null;
  variants: Variant[] | null;
  images: string[];
  category: CategoryId;
  iphone: boolean | null;
  featured: boolean | null;
  sort_order: number;
  fit: "cover" | "contain" | null;
};

function mapProduct(row: ProductRow): Product {
  return {
    slug: row.slug,
    name: row.name,
    description: row.description,
    price: row.price,
    variants: row.variants ?? undefined,
    images: row.images,
    category: row.category,
    iphone: row.iphone || undefined,
    featured: row.featured || undefined,
    order: row.sort_order,
    fit: row.fit ?? undefined,
  };
}

export async function getCategories() {
  if (!isSupabaseConfigured()) return CATEGORIES;

  try {
    const { data, error } = await getSupabase()
      .from("nazori_categories")
      .select("id,name,blurb,image")
      .order("id");

    if (error || !data?.length) return CATEGORIES;
    return (data as CategoryRow[]).map((c) => ({
      id: c.id as CategoryId,
      name: c.name,
      blurb: c.blurb,
      image: c.image,
    }));
  } catch {
    return CATEGORIES;
  }
}

export async function getProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured()) return PRODUCTS;

  try {
    const { data, error } = await getSupabase()
      .from("nazori_products")
      .select(
        "slug,name,description,price,variants,images,category,iphone,featured,sort_order,fit",
      )
      .order("sort_order", { ascending: false });

    if (error || !data?.length) return PRODUCTS;
    return (data as ProductRow[]).map(mapProduct);
  } catch {
    return PRODUCTS;
  }
}

export async function getProductBySlug(slug: string) {
  const products = await getProducts();
  return products.find((p) => p.slug === slug);
}

export async function getCategoryById(id: CategoryId) {
  const categories = await getCategories();
  return categories.find((c) => c.id === id);
}

export function categoryCountOf(products: Product[], id: CategoryId) {
  return products.filter((p) => p.category === id).length;
}

export function iphoneCountOf(products: Product[]) {
  return products.filter((p) => p.iphone).length;
}

export function latestOf(products: Product[]) {
  return [...products].sort((a, b) => b.order - a.order);
}

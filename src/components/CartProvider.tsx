"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getProduct, type Product } from "@/data/products";

type StoredLine = { slug: string; variant?: string; qty: number };

export type CartLine = {
  key: string;
  product: Product;
  variantKey?: string;
  variantLabel?: string;
  unitPrice: number | null;
  qty: number;
};

type CartCtx = {
  lines: CartLine[];
  count: number;
  total: number;
  unpriced: number;
  ready: boolean;
  add: (slug: string, qty?: number, variant?: string) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  toast: string | null;
};

const Ctx = createContext<CartCtx | null>(null);
const STORAGE_KEY = "nadhori-cart-v1";
const lineKey = (slug: string, variant?: string) =>
  variant ? `${slug}::${variant}` : slug;

export function CartProvider({ children }: { children: ReactNode }) {
  const [stored, setStored] = useState<StoredLine[]>([]);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredLine[];
        if (Array.isArray(parsed)) {
          setStored(
            parsed.filter(
              (l) => l && getProduct(l.slug) && Number.isFinite(l.qty) && l.qty > 0,
            ),
          );
        }
      }
    } catch {
      /* تجاهل */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } catch {
      /* تجاهل */
    }
  }, [stored, ready]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const add = useCallback((slug: string, qty = 1, variant?: string) => {
    const p = getProduct(slug);
    if (!p) return;
    const v = p.variants ? (variant ?? p.variants[0].key) : undefined;
    setStored((prev) => {
      const idx = prev.findIndex((l) => l.slug === slug && l.variant === v);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: Math.min(9999, next[idx].qty + qty) };
        return next;
      }
      return [...prev, { slug, variant: v, qty }];
    });
    setToast(`تمت إضافة «${p.name}» إلى السلة`);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    const q = Math.max(1, Math.min(9999, Math.floor(qty) || 1));
    setStored((prev) =>
      prev.map((l) => (lineKey(l.slug, l.variant) === key ? { ...l, qty: q } : l)),
    );
  }, []);

  const remove = useCallback((key: string) => {
    setStored((prev) => prev.filter((l) => lineKey(l.slug, l.variant) !== key));
  }, []);

  const clear = useCallback(() => setStored([]), []);

  const lines = useMemo<CartLine[]>(
    () =>
      stored.flatMap((l) => {
        const product = getProduct(l.slug);
        if (!product) return [];
        const variant = product.variants?.find((v) => v.key === l.variant);
        return [
          {
            key: lineKey(l.slug, l.variant),
            product,
            variantKey: variant?.key,
            variantLabel: variant?.label,
            unitPrice: variant ? variant.price : product.price,
            qty: l.qty,
          },
        ];
      }),
    [stored],
  );

  const value = useMemo<CartCtx>(
    () => ({
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      total: lines.reduce((s, l) => s + (l.unitPrice ?? 0) * l.qty, 0),
      unpriced: lines.filter((l) => l.unitPrice == null).length,
      ready,
      add,
      setQty,
      remove,
      clear,
      toast,
    }),
    [lines, ready, add, setQty, remove, clear, toast],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}

-- Nazori mobile accessories catalog
create table if not exists public.nazori_categories (
  id text primary key,
  name text not null,
  blurb text not null,
  image text not null
);

create table if not exists public.nazori_products (
  slug text primary key,
  name text not null,
  description text not null,
  price integer,
  variants jsonb,
  images text[] not null default '{}',
  category text not null references public.nazori_categories (id),
  iphone boolean not null default false,
  featured boolean not null default false,
  sort_order integer not null default 0,
  fit text
);

create index if not exists nazori_products_category_idx on public.nazori_products (category);
create index if not exists nazori_products_sort_order_idx on public.nazori_products (sort_order desc);

alter table public.nazori_categories enable row level security;
alter table public.nazori_products enable row level security;

drop policy if exists "Public read nazori_categories" on public.nazori_categories;
create policy "Public read nazori_categories"
  on public.nazori_categories for select
  using (true);

drop policy if exists "Public read nazori_products" on public.nazori_products;
create policy "Public read nazori_products"
  on public.nazori_products for select
  using (true);

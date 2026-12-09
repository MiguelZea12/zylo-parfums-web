-- Zylo Parfums: catálogo de marcas y productos (lectura pública, escritura solo desde el dashboard / service role)

create schema if not exists private;

create type public.product_gender as enum ('hombre', 'mujer', 'unisex');
create type public.product_type as enum ('perfume', 'combo');

create table public.brands (
  id bigint generated always as identity primary key,
  name text not null unique check (char_length(name) between 1 and 80),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.brands is 'Casas de perfumería (Jean Paul Gaultier, Paco Rabanne, Lattafa, ...).';

create table public.products (
  id bigint generated always as identity primary key,
  brand_id bigint not null references public.brands (id) on delete restrict,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (char_length(name) between 1 and 120),
  gender public.product_gender not null,
  product_type public.product_type not null default 'perfume',
  description text,
  accords text[] not null default '{}',
  notes text[] not null default '{}',
  notes_top text[] not null default '{}',
  notes_heart text[] not null default '{}',
  notes_base text[] not null default '{}',
  occasions text[] not null default '{}',
  price_unit numeric(10, 2) not null check (price_unit > 0),
  price_wholesale numeric(10, 2) check (price_wholesale > 0 and price_wholesale <= price_unit),
  volume_ml smallint check (volume_ml > 0),
  image_path text,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.products is 'Perfumes y combos del catálogo Zylo (calidad 1.1).';
comment on column public.products.notes is 'Notas principales cuando el catálogo no detalla pirámide olfativa.';
comment on column public.products.price_unit is 'Precio por unidad (USD).';
comment on column public.products.price_wholesale is 'Precio por mayor (USD), aplica desde 6 unidades variadas.';

create index products_brand_id_idx on public.products (brand_id);
create index products_catalog_idx on public.products (gender, product_type, sort_order) where is_active;
create index products_featured_idx on public.products (sort_order) where is_active and is_featured;

create function private.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger brands_set_updated_at
  before update on public.brands
  for each row execute function private.set_updated_at();

create trigger products_set_updated_at
  before update on public.products
  for each row execute function private.set_updated_at();

alter table public.brands enable row level security;
alter table public.products enable row level security;

revoke all on public.brands, public.products from anon, authenticated;
grant select on public.brands, public.products to anon, authenticated;

create policy "Marcas visibles para todos"
  on public.brands for select
  to anon, authenticated
  using (true);

create policy "Productos activos visibles para todos"
  on public.products for select
  to anon, authenticated
  using (is_active);

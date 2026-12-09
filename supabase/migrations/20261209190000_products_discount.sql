-- Columnas de descuento en productos
alter table public.products
  add column if not exists discount_pct    numeric(5,2) check (discount_pct >= 0 and discount_pct <= 100),
  add column if not exists discount_active boolean      not null default false,
  add column if not exists discount_start  timestamptz,
  add column if not exists discount_end    timestamptz;

comment on column public.products.discount_pct    is 'Porcentaje de descuento 0-100. Nulo = sin descuento configurado.';
comment on column public.products.discount_active is 'Activa el descuento manualmente (independiente de las fechas).';
comment on column public.products.discount_start  is 'Inicio del periodo de descuento (UTC). Nulo = sin restriccion de inicio.';
comment on column public.products.discount_end    is 'Fin del periodo de descuento (UTC). Nulo = sin restriccion de fin.';
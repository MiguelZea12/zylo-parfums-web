-- Alcance del descuento y promoción "unidad al precio por mayor"
alter table public.products
  add column if not exists discount_scope text not null default 'both'
    check (discount_scope in ('both', 'unit', 'wholesale')),
  add column if not exists promo_unit_at_wholesale boolean not null default false;

comment on column public.products.discount_scope is 'both | unit | wholesale: sobre qué tarifas aplica el % cuando la promo está activa.';
comment on column public.products.promo_unit_at_wholesale is 'Con la promo activa, la venta por unidad usa price_wholesale sin exigir cantidad mínima.';
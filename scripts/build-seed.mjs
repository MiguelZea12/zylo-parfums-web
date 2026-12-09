// Genera supabase/seed/seed.sql a partir de supabase/seed/catalog.json.
// Uso: node scripts/build-seed.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const catalog = JSON.parse(
  readFileSync(join(root, "supabase/seed/catalog.json"), "utf8"),
);

export const slugify = (value) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const lit = (value) =>
  value === null || value === undefined
    ? "null"
    : `'${String(value).replace(/'/g, "''")}'`;
const arr = (values = []) =>
  values.length ? `array[${values.map(lit).join(", ")}]::text[]` : "'{}'::text[]";
const num = (value) => (value === null || value === undefined ? "null" : String(value));

const brands = [...new Set(catalog.map((p) => p.brand))].sort((a, b) =>
  a.localeCompare(b, "es"),
);

const seen = new Set();
const rows = catalog.map((p) => {
  const slug = slugify(p.name);
  if (seen.has(slug)) throw new Error(`Slug duplicado: ${slug}`);
  seen.add(slug);
  const pyramid = p.pyramid ?? {};
  return `  (${lit(slugify(p.brand))}, ${lit(slug)}, ${lit(p.name)}, ${lit(p.gender)}, ${lit(p.type)}, ${lit(p.description)}, ${arr(p.accords)}, ${arr(p.notes)}, ${arr(pyramid.top)}, ${arr(pyramid.heart)}, ${arr(pyramid.base)}, ${arr(p.occasions)}, ${num(p.u)}, ${num(p.m)}, ${num(p.volume)}, ${lit(`/perfumes/${slug}.webp`)}, ${p.featured ? "true" : "false"}, ${p.page})`;
});

const sql = `-- Generado por scripts/build-seed.mjs. No editar a mano.
insert into public.brands (name, slug) values
${brands.map((b) => `  (${lit(b)}, ${lit(slugify(b))})`).join(",\n")}
on conflict (slug) do update set name = excluded.name;

insert into public.products (
  brand_id, slug, name, gender, product_type, description, accords, notes,
  notes_top, notes_heart, notes_base, occasions, price_unit, price_wholesale,
  volume_ml, image_path, is_featured, sort_order
)
select b.id, v.slug, v.name, v.gender::public.product_gender, v.product_type::public.product_type,
       v.description, v.accords, v.notes, v.notes_top, v.notes_heart, v.notes_base, v.occasions,
       v.price_unit, v.price_wholesale, v.volume_ml, v.image_path, v.is_featured, v.sort_order
from (values
${rows.join(",\n")}
) as v (brand_slug, slug, name, gender, product_type, description, accords, notes,
        notes_top, notes_heart, notes_base, occasions, price_unit, price_wholesale,
        volume_ml, image_path, is_featured, sort_order)
join public.brands b on b.slug = v.brand_slug
on conflict (slug) do update set
  brand_id = excluded.brand_id,
  name = excluded.name,
  gender = excluded.gender,
  product_type = excluded.product_type,
  description = excluded.description,
  accords = excluded.accords,
  notes = excluded.notes,
  notes_top = excluded.notes_top,
  notes_heart = excluded.notes_heart,
  notes_base = excluded.notes_base,
  occasions = excluded.occasions,
  price_unit = excluded.price_unit,
  price_wholesale = excluded.price_wholesale,
  volume_ml = excluded.volume_ml,
  image_path = excluded.image_path,
  is_featured = excluded.is_featured,
  sort_order = excluded.sort_order;
`;

writeFileSync(join(root, "supabase/seed/seed.sql"), sql);
console.log(`${brands.length} marcas, ${rows.length} productos`);

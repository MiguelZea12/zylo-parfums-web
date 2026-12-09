# Zylo Parfums · Web

Catálogo de perfumes calidad 1.1 hecho con Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS 4, Three.js (hero 3D) y Supabase.

## Puesta en marcha

```bash
npm install
cp .env.example .env.local   # completa las variables
npm run dev
```

| Variable | Descripción |
| --- | --- |
| `SUPABASE_URL` / `SUPABASE_PUBLISHABLE_KEY` | Proyecto `zylo_web` (clave publicable, solo lectura por RLS) |
| `NEXT_PUBLIC_SITE_URL` | URL pública del sitio (se usa en los mensajes de WhatsApp y el sitemap) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Número en formato internacional sin `+` (ej. `593991234567`) |
| `NEXT_PUBLIC_INSTAGRAM_URL` / `NEXT_PUBLIC_TIKTOK_URL` | Opcionales; si están vacías no se muestran |
| `REVALIDATE_SECRET` | Secreto para `POST /api/revalidate` |

## Base de datos

- `supabase/migrations/` — esquema: `brands`, `products`, enums `product_gender` / `product_type`, RLS de solo lectura pública (solo productos con `is_active = true`).
- `supabase/seed/catalog.json` — catálogo extraído del PDF. Para regenerar el SQL: `node scripts/build-seed.mjs` → `supabase/seed/seed.sql` (idempotente, hace *upsert* por `slug`).

**Panel admin:** proyecto hermano `zylo_parfums_admin` (puerto 3001) con login, CRUD de productos y marcas en Supabase. Tras guardar, invalida la caché de esta web vía `REVALIDATE_SECRET`.

Los productos también se pueden editar desde el Table Editor de Supabase. La tienda consulta el catálogo en cada visita, así que un borrado se ve al recargar. El panel admin además puede invalidar cachés antiguas:

```bash
curl -X POST https://tu-dominio.com/api/revalidate -H "Authorization: Bearer $REVALIDATE_SECRET"
```

Para ocultar un perfume sin borrarlo, pon `is_active = false`. Las imágenes viven en `public/perfumes/<slug>.webp` y se referencian en `products.image_path`.

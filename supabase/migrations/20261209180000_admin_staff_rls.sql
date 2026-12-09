-- Panel admin Zylo: miembros de equipo con acceso de escritura vía RLS.

create table public.staff_members (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

comment on table public.staff_members is 'Usuarios de Supabase Auth autorizados para el dashboard admin.';

alter table public.staff_members enable row level security;

revoke all on public.staff_members from anon, authenticated;
grant select on public.staff_members to authenticated;

create policy "Staff ve su propia fila"
  on public.staff_members for select
  to authenticated
  using (user_id = (select auth.uid()));

-- Lectura pública: solo productos activos (antes mezclaba authenticated).
drop policy if exists "Productos activos visibles para todos" on public.products;

create policy "Productos activos públicos"
  on public.products for select
  to anon
  using (is_active);

create policy "Staff lee todos los productos"
  on public.products for select
  to authenticated
  using (
    exists (
      select 1
      from public.staff_members s
      where s.user_id = (select auth.uid())
    )
  );

grant insert, update, delete on public.products to authenticated;
grant insert, update, delete on public.brands to authenticated;

create policy "Staff inserta productos"
  on public.products for insert
  to authenticated
  with check (
    exists (
      select 1 from public.staff_members s where s.user_id = (select auth.uid())
    )
  );

create policy "Staff actualiza productos"
  on public.products for update
  to authenticated
  using (
    exists (
      select 1 from public.staff_members s where s.user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.staff_members s where s.user_id = (select auth.uid())
    )
  );

create policy "Staff elimina productos"
  on public.products for delete
  to authenticated
  using (
    exists (
      select 1 from public.staff_members s where s.user_id = (select auth.uid())
    )
  );

create policy "Staff inserta marcas"
  on public.brands for insert
  to authenticated
  with check (
    exists (
      select 1 from public.staff_members s where s.user_id = (select auth.uid())
    )
  );

create policy "Staff actualiza marcas"
  on public.brands for update
  to authenticated
  using (
    exists (
      select 1 from public.staff_members s where s.user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.staff_members s where s.user_id = (select auth.uid())
    )
  );

create policy "Staff elimina marcas"
  on public.brands for delete
  to authenticated
  using (
    exists (
      select 1 from public.staff_members s where s.user_id = (select auth.uid())
    )
  );

-- Imágenes de catálogo (lectura pública, escritura solo staff).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-images',
  'product-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']::text[]
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "Imágenes públicas"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'product-images');

create policy "Staff sube imágenes"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'product-images'
    and exists (
      select 1 from public.staff_members s where s.user_id = (select auth.uid())
    )
  );

create policy "Staff actualiza imágenes"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'product-images'
    and exists (
      select 1 from public.staff_members s where s.user_id = (select auth.uid())
    )
  )
  with check (
    bucket_id = 'product-images'
    and exists (
      select 1 from public.staff_members s where s.user_id = (select auth.uid())
    )
  );

create policy "Staff elimina imágenes"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'product-images'
    and exists (
      select 1 from public.staff_members s where s.user_id = (select auth.uid())
    )
  );
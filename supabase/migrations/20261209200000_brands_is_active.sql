alter table public.brands
  add column if not exists is_active boolean not null default true;

drop policy if exists "Marcas visibles para todos" on public.brands;

create policy "Marcas activas públicas"
  on public.brands for select
  to anon
  using (is_active);

create policy "Staff lee todas las marcas"
  on public.brands for select
  to authenticated
  using (
    exists (
      select 1 from public.staff_members s where s.user_id = (select auth.uid())
    )
  );
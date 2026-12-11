-- ============================================================================
-- Setup completo do Supabase para o Studio Ludmila Ribeiro
-- Execute este script no SQL Editor do painel do Supabase (SQL Editor > New query)
-- ============================================================================

-- 1. Tabela de Agendamentos
create table if not exists public.bookings (
  id text primary key,
  name text not null,
  whatsapp text not null,
  services jsonb not null default '[]'::jsonb,
  date text not null,
  time text not null,
  observations text,
  "paymentMethod" text not null,
  "paymentStatus" text not null,
  status text not null default 'pendente',
  "estimatedTotal" numeric,
  "createdAt" timestamptz not null default now()
);

-- 2. Tabela de Imagens Customizadas do Site (Hero, Logo, Sobre, Cursos, Ícones)
create table if not exists public.site_images (
  key text primary key,
  url text not null,
  updated_at timestamptz not null default now()
);

-- 3. Tabela da Galeria / Carrossel "O Studio"
create table if not exists public.about_gallery (
  id text primary key,
  url text not null,
  caption text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 4. Tabela de Configurações Gerais (Textos, Cores, Horários e Serviços)
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- 5. Políticas de acesso (RLS) e Permissões para anon/authenticated
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.bookings, public.site_images, public.about_gallery, public.site_settings to anon, authenticated;

alter table public.bookings enable row level security;
alter table public.site_images enable row level security;
alter table public.about_gallery enable row level security;
alter table public.site_settings enable row level security;

-- Bookings: leitura, criação, edição e exclusão pelo site/admin
drop policy if exists "bookings_all_access" on public.bookings;
create policy "bookings_all_access"
  on public.bookings
  for all
  using (true)
  with check (true);

-- Site Images: leitura pública e gerenciamento pelo admin
drop policy if exists "site_images_all_access" on public.site_images;
create policy "site_images_all_access"
  on public.site_images
  for all
  using (true)
  with check (true);

-- About Gallery: leitura pública e gerenciamento pelo admin
drop policy if exists "about_gallery_all_access" on public.about_gallery;
create policy "about_gallery_all_access"
  on public.about_gallery
  for all
  using (true)
  with check (true);

-- Site Settings: leitura pública e gerenciamento pelo admin
drop policy if exists "site_settings_all_access" on public.site_settings;
create policy "site_settings_all_access"
  on public.site_settings
  for all
  using (true)
  with check (true);

-- 6. Bucket de Storage público para fotos do site ("studio-media")
insert into storage.buckets (id, name, public)
values ('studio-media', 'studio-media', true)
on conflict (id) do update set public = true;

-- Políticas do Storage para permitir leitura pública e upload/atualização/remoção pelo admin
drop policy if exists "studio_media_public_read" on storage.objects;
create policy "studio_media_public_read"
  on storage.objects
  for select
  using (bucket_id = 'studio-media');

drop policy if exists "studio_media_insert" on storage.objects;
create policy "studio_media_insert"
  on storage.objects
  for insert
  with check (bucket_id = 'studio-media');

drop policy if exists "studio_media_update" on storage.objects;
create policy "studio_media_update"
  on storage.objects
  for update
  using (bucket_id = 'studio-media')
  with check (bucket_id = 'studio-media');

drop policy if exists "studio_media_delete" on storage.objects;
create policy "studio_media_delete"
  on storage.objects
  for delete
  using (bucket_id = 'studio-media');

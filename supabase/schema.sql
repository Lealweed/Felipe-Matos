-- ================================================================
-- SCHEMA MESTRE — Instituto Felipe Matos
-- Execute este script inteiro no SQL Editor do Supabase
-- Supabase Dashboard → SQL Editor → New Query → Cole e Execute
-- ================================================================

-- 1. Habilitar extensão UUID
create extension if not exists "uuid-ossp";

-- ----------------------------------------------------------------
-- 2. Tabela principal de mídias
-- ----------------------------------------------------------------
create table if not exists public.media (
  id              uuid        default uuid_generate_v4() primary key,
  title           text        not null,
  description     text,
  type            text        not null check (type in ('image', 'video')),
  url             text        not null,
  storage_path    text        not null,
  section         text        not null check (section in ('hero', 'gallery', 'specialties')),
  specialty_index integer     check (specialty_index in (0, 1, 2)),
  display_order   integer     default 0 not null,
  active          boolean     default true not null,
  created_at      timestamptz default now() not null,
  updated_at      timestamptz default now() not null
);

-- ----------------------------------------------------------------
-- 3. Trigger: atualiza updated_at automaticamente
-- ----------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists on_media_updated on public.media;
create trigger on_media_updated
  before update on public.media
  for each row execute procedure public.handle_updated_at();

-- ----------------------------------------------------------------
-- 4. Row Level Security (RLS)
-- ----------------------------------------------------------------
alter table public.media enable row level security;

-- Qualquer pessoa pode ler mídias ativas (landing page pública)
drop policy if exists "Leitura pública de mídias ativas" on public.media;
create policy "Leitura pública de mídias ativas"
  on public.media for select
  using (active = true);

-- Usuários autenticados (admin) gerenciam todas as mídias
drop policy if exists "Admin gerencia mídias" on public.media;
create policy "Admin gerencia mídias"
  on public.media for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- ----------------------------------------------------------------
-- 5. Storage Bucket para mídias
-- ----------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media',
  'media',
  true,
  52428800, -- 50 MB
  array[
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'image/gif',
    'video/mp4',
    'video/webm'
  ]
)
on conflict (id) do nothing;

-- Leitura pública dos arquivos no storage
drop policy if exists "Arquivos públicos legíveis" on storage.objects;
create policy "Arquivos públicos legíveis"
  on storage.objects for select
  using (bucket_id = 'media');

-- Admins autenticados podem fazer upload
drop policy if exists "Admins fazem upload" on storage.objects;
create policy "Admins fazem upload"
  on storage.objects for insert
  with check (bucket_id = 'media' and auth.role() = 'authenticated');

-- Admins autenticados podem atualizar arquivos
drop policy if exists "Admins atualizam arquivos" on storage.objects;
create policy "Admins atualizam arquivos"
  on storage.objects for update
  using (bucket_id = 'media' and auth.role() = 'authenticated');

-- Admins autenticados podem deletar arquivos
drop policy if exists "Admins deletam arquivos" on storage.objects;
create policy "Admins deletam arquivos"
  on storage.objects for delete
  using (bucket_id = 'media' and auth.role() = 'authenticated');

-- ================================================================
-- PRONTO! Schema criado com sucesso.
-- Próximos passos:
--   1. Crie um usuário admin em: Authentication → Users → Add user
--   2. Acesse /admin no site para fazer login
--   3. Faça upload das imagens/vídeos pelo painel
-- ================================================================

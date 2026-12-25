-- Run this SQL once in your Supabase Dashboard -> SQL Editor

create table if not exists public.site_data (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- Keep RLS enabled; our Next.js server routes use SUPABASE_SERVICE_ROLE_KEY
alter table public.site_data enable row level security;

-- Grant table privileges to service_role
grant select, insert, update, delete on public.site_data to service_role;

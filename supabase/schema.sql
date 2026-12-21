-- FundExtract schema (all objects are fx_-prefixed so they cannot collide with other apps in the same Supabase project). Run once in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.fx_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text,
  plan text not null default 'free' check (plan in ('free','starter','professional','scale')),
  plan_status text not null default 'inactive',
  stripe_customer_id text,
  created_at timestamptz not null default now()
);
create table if not exists public.fx_documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  file_name text not null, storage_path text not null, mime_type text, size_bytes bigint,
  doc_type text, status text not null default 'uploaded' check (status in ('uploaded','processing','extracted','failed')),
  error text, extracted jsonb, confidence numeric, reviewed boolean not null default false,
  created_at timestamptz not null default now(), processed_at timestamptz
);
create index if not exists fx_documents_user_idx on public.fx_documents(user_id, created_at desc);
create table if not exists public.fx_usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  document_id uuid references public.fx_documents(id) on delete set null,
  kind text not null default 'extraction', credits int not null default 1,
  created_at timestamptz not null default now()
);
create index if not exists fx_usage_user_idx on public.fx_usage_events(user_id, created_at desc);
create table if not exists public.fx_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  plan text not null, amount_total int, currency text,
  stripe_session_id text unique, stripe_customer_id text, stripe_subscription_id text,
  status text not null default 'paid', created_at timestamptz not null default now()
);
create table if not exists public.fx_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null, body text, read boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.fx_leads (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'demo', name text, email text not null, company text, message text,
  created_at timestamptz not null default now()
);

alter table public.fx_profiles enable row level security;
alter table public.fx_documents enable row level security;
alter table public.fx_usage_events enable row level security;
alter table public.fx_subscriptions enable row level security;
alter table public.fx_notifications enable row level security;
alter table public.fx_leads enable row level security;

create policy "fx own profile read" on public.fx_profiles for select using (auth.uid() = id);
-- Users may edit name/company only; plan fields are written by the webhook (service role) alone.
create policy "fx own profile update" on public.fx_profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "fx own profile insert" on public.fx_profiles for insert with check (auth.uid() = id);

create policy "fx own docs all" on public.fx_documents for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "fx own usage read" on public.fx_usage_events for select using (auth.uid() = user_id);
create policy "fx own usage insert" on public.fx_usage_events for insert with check (auth.uid() = user_id);
create policy "fx own subs read" on public.fx_subscriptions for select using (auth.uid() = user_id);
create policy "fx own notifs read" on public.fx_notifications for select using (auth.uid() = user_id);
create policy "fx own notifs update" on public.fx_notifications for update using (auth.uid() = user_id);
create policy "fx anyone can submit lead" on public.fx_leads for insert to anon, authenticated with check (true);

create or replace function public.fx_handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.fx_profiles (id, email, full_name, company)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'company')
  on conflict (id) do nothing;
  insert into public.fx_notifications (user_id, title, body) values (new.id, 'Welcome to FundExtract', 'Upload your first fund document to see structured extraction in action.');
  return new;
end $$;
drop trigger if exists fx_on_auth_user_created on auth.users;
create trigger fx_on_auth_user_created after insert on auth.users for each row execute function public.fx_handle_new_user();

-- Private storage bucket; files live under <user_id>/...
insert into storage.buckets (id, name, public) values ('fx-documents','fx-documents', false) on conflict (id) do nothing;
create policy "fx own files read" on storage.objects for select using (bucket_id='fx-documents' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "fx own files insert" on storage.objects for insert with check (bucket_id='fx-documents' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "fx own files delete" on storage.objects for delete using (bucket_id='fx-documents' and (storage.foldername(name))[1] = auth.uid()::text);

-- Explicit grants (this project does not auto-grant table privileges to API roles).
grant usage on schema public to anon, authenticated, service_role;
grant select, insert on public.fx_profiles to authenticated;
grant update (email, full_name, company) on public.fx_profiles to authenticated;
grant select, insert, update, delete on public.fx_documents to authenticated;
grant select, insert on public.fx_usage_events to authenticated;
grant select on public.fx_subscriptions to authenticated;
grant select, update on public.fx_notifications to authenticated;
grant insert on public.fx_leads to anon, authenticated;
grant all on public.fx_profiles, public.fx_documents, public.fx_usage_events, public.fx_subscriptions, public.fx_notifications, public.fx_leads to service_role;

-- Run this once in Supabase > SQL Editor
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) <= 120),
  email text not null check (char_length(email) <= 200),
  phone text check (char_length(phone) <= 40),
  service text check (char_length(service) <= 120),
  budget text check (char_length(budget) <= 80),
  message text not null check (char_length(message) <= 2000)
);

alter table public.enquiries enable row level security;

-- Visitors (anon) can ONLY add enquiries. They cannot read, edit or delete any.
drop policy if exists "Anyone can submit an enquiry" on public.enquiries;
create policy "Anyone can submit an enquiry"
  on public.enquiries for insert to anon
  with check (true);

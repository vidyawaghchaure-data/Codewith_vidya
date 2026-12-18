-- Run this once in Supabase > SQL Editor
create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) <= 80),
  role text check (char_length(role) <= 80),
  rating int not null check (rating between 1 and 5),
  message text not null check (char_length(message) between 10 and 500),
  approved boolean not null default false
);

alter table public.feedback enable row level security;

-- Visitors can only ADD feedback, and it always starts as not approved.
drop policy if exists "Anyone can submit feedback" on public.feedback;
create policy "Anyone can submit feedback"
  on public.feedback for insert to anon
  with check (approved = false);

-- The website can only READ feedback that you have approved.
drop policy if exists "Anyone can read approved feedback" on public.feedback;
create policy "Anyone can read approved feedback"
  on public.feedback for select to anon
  using (approved = true);

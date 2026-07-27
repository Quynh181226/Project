create table if not exists public.admin_accounts (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  password_hash text not null,
  full_name text not null,
  role public.admin_role not null default 'owner',
  status text not null default 'active',
  last_login_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_admin_accounts_updated_at on public.admin_accounts;
create trigger trg_admin_accounts_updated_at
before update on public.admin_accounts
for each row execute function public.set_updated_at();

alter table public.admin_accounts enable row level security;

drop policy if exists "Service role can manage admin accounts" on public.admin_accounts;
create policy "Service role can manage admin accounts"
on public.admin_accounts for all
using (auth.role() = 'service_role')
with check (auth.role() = 'service_role');

insert into public.admin_accounts (
  id,
  email,
  password_hash,
  full_name,
  role,
  status
) values (
  '11111111-1111-4111-8111-111111111111',
  'jikkei@dev.com',
  'd04b98f48e8f8bcc15c6ae5ac050801cd6dcfd428fb5f9e65c4e16e7807340fa',
  'Đinh Đình Thành',
  'owner',
  'active'
)
on conflict (email) do update set
  password_hash = excluded.password_hash,
  full_name = excluded.full_name,
  role = excluded.role,
  status = excluded.status;

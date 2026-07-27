-- Server-side admin sessions and Cloudinary-backed experience image gallery.

create table if not exists public.admin_sessions (
  id uuid primary key default gen_random_uuid(),
  admin_account_id uuid not null references public.admin_accounts(id) on delete cascade,
  token_hash text not null unique,
  csrf_token_hash text not null,
  expires_at timestamptz not null,
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_admin_sessions_active_account
on public.admin_sessions(admin_account_id, expires_at)
where revoked_at is null;

alter table public.admin_sessions enable row level security;

drop policy if exists "Service role can manage admin sessions" on public.admin_sessions;
create policy "Service role can manage admin sessions"
on public.admin_sessions for all
to service_role
using (true)
with check (true);

create table if not exists public.experience_images (
  id uuid primary key default gen_random_uuid(),
  experience_id uuid not null references public.experiences(id) on delete cascade,
  cloudinary_public_id text not null unique,
  secure_url text not null,
  width integer check (width is null or width > 0),
  height integer check (height is null or height > 0),
  bytes integer check (bytes is null or bytes >= 0),
  format text,
  sort_order integer not null check (sort_order between 0 and 4),
  created_at timestamptz not null default now(),
  unique (experience_id, sort_order)
);

create index if not exists idx_experience_images_experience_sort
on public.experience_images(experience_id, sort_order);

create or replace function public.enforce_experience_image_limit()
returns trigger
language plpgsql
as $$
begin
  if (select count(*) from public.experience_images where experience_id = new.experience_id and id is distinct from new.id) >= 5 then
    raise exception 'Each experience can have at most 5 images';
  end if;
  return new;
end;
$$;

drop trigger if exists trg_experience_images_limit on public.experience_images;
create trigger trg_experience_images_limit
before insert or update of experience_id on public.experience_images
for each row execute function public.enforce_experience_image_limit();

alter table public.experience_images enable row level security;

drop policy if exists "Public can read images for published experiences" on public.experience_images;
create policy "Public can read images for published experiences"
on public.experience_images for select
to anon, authenticated
using (
  exists (
    select 1
    from public.experiences
    where experiences.id = experience_images.experience_id
      and experiences.status = 'published'
  )
);

drop policy if exists "Service role can manage experience images" on public.experience_images;
create policy "Service role can manage experience images"
on public.experience_images for all
to service_role
using (true)
with check (true);

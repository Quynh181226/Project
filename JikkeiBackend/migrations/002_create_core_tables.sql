-- JikkeiBackend migration 002
-- Core tables for the Jikkei website introduction project.

create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role public.admin_role not null default 'owner',
  status text not null default 'active',
  last_login_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_pages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text,
  meta_title text,
  meta_description text,
  status public.content_status not null default 'draft',
  published_at timestamptz,
  created_by uuid references public.admin_profiles(id) on delete set null,
  updated_by uuid references public.admin_profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  bucket text not null default 'public',
  path text not null,
  alt_text text,
  mime_type text,
  size_bytes integer check (size_bytes is null or size_bytes >= 0),
  width integer check (width is null or width >= 0),
  height integer check (height is null or height >= 0),
  uploaded_by uuid references public.admin_profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (bucket, path)
);

create table if not exists public.banners (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text,
  image_asset_id uuid references public.media_assets(id) on delete set null,
  cta_label text,
  cta_url text,
  placement text not null default 'home_hero',
  sort_order integer not null default 0,
  starts_at timestamptz,
  ends_at timestamptz,
  status public.content_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.experience_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  sort_order integer not null default 0,
  status public.content_status not null default 'published',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.experience_categories(id) on delete set null,
  name text not null,
  slug text not null unique,
  summary text,
  description text,
  cover_asset_id uuid references public.media_assets(id) on delete set null,
  age_range text,
  location_label text,
  duration_minutes integer check (duration_minutes is null or duration_minutes >= 0),
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  status public.content_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ticket_products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price_amount numeric(12,2) not null check (price_amount >= 0),
  currency text not null default 'VND',
  conditions text,
  booking_url text,
  sort_order integer not null default 0,
  status public.content_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.event_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  summary text,
  body text,
  cover_asset_id uuid references public.media_assets(id) on delete set null,
  event_start_at timestamptz,
  event_end_at timestamptz,
  promotion_label text,
  status public.content_status not null default 'draft',
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.faq_items (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  category text,
  sort_order integer not null default 0,
  status public.content_status not null default 'published',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.contact_leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text,
  phone text,
  request_type text not null default 'general',
  message text not null,
  source_url text,
  campaign_source text,
  status public.lead_status not null default 'new',
  assigned_to uuid references public.admin_profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.b2b_quote_requests (
  id uuid primary key default gen_random_uuid(),
  organization_name text not null,
  contact_name text not null,
  email text,
  phone text not null,
  request_type text not null default 'group_visit',
  expected_date date,
  guest_count integer check (guest_count is null or guest_count > 0),
  fnb_required boolean not null default false,
  message text,
  status public.lead_status not null default 'new',
  assigned_to uuid references public.admin_profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.job_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  department text,
  location text,
  employment_type text,
  description text,
  requirements text,
  benefits text,
  status public.content_status not null default 'draft',
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.job_applications (
  id uuid primary key default gen_random_uuid(),
  job_post_id uuid references public.job_posts(id) on delete set null,
  full_name text not null,
  email text not null,
  phone text,
  cv_asset_id uuid references public.media_assets(id) on delete set null,
  cover_note text,
  status text not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.redirect_links (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  label text not null,
  target_url text not null,
  description text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null,
  description text,
  updated_by uuid references public.admin_profiles(id) on delete set null,
  updated_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.admin_profiles(id) on delete set null,
  action text not null,
  entity_table text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

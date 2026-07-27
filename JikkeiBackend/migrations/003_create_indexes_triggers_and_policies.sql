-- JikkeiBackend migration 003
-- Indexes, updated_at triggers and initial RLS policy posture.

create index if not exists idx_site_pages_status on public.site_pages(status);
create index if not exists idx_banners_placement_status on public.banners(placement, status);
create index if not exists idx_experiences_category_status on public.experiences(category_id, status);
create index if not exists idx_ticket_products_status_sort on public.ticket_products(status, sort_order);
create index if not exists idx_event_posts_status_published on public.event_posts(status, published_at);
create index if not exists idx_faq_items_status_sort on public.faq_items(status, sort_order);
create index if not exists idx_contact_leads_status_created on public.contact_leads(status, created_at desc);
create index if not exists idx_b2b_quote_requests_status_created on public.b2b_quote_requests(status, created_at desc);
create index if not exists idx_job_posts_status_published on public.job_posts(status, published_at);
create index if not exists idx_job_applications_job_post on public.job_applications(job_post_id);
create index if not exists idx_audit_logs_entity on public.audit_logs(entity_table, entity_id);

drop trigger if exists trg_admin_profiles_updated_at on public.admin_profiles;
create trigger trg_admin_profiles_updated_at
before update on public.admin_profiles
for each row execute function public.set_updated_at();

drop trigger if exists trg_site_pages_updated_at on public.site_pages;
create trigger trg_site_pages_updated_at
before update on public.site_pages
for each row execute function public.set_updated_at();

drop trigger if exists trg_banners_updated_at on public.banners;
create trigger trg_banners_updated_at
before update on public.banners
for each row execute function public.set_updated_at();

drop trigger if exists trg_experience_categories_updated_at on public.experience_categories;
create trigger trg_experience_categories_updated_at
before update on public.experience_categories
for each row execute function public.set_updated_at();

drop trigger if exists trg_experiences_updated_at on public.experiences;
create trigger trg_experiences_updated_at
before update on public.experiences
for each row execute function public.set_updated_at();

drop trigger if exists trg_ticket_products_updated_at on public.ticket_products;
create trigger trg_ticket_products_updated_at
before update on public.ticket_products
for each row execute function public.set_updated_at();

drop trigger if exists trg_event_posts_updated_at on public.event_posts;
create trigger trg_event_posts_updated_at
before update on public.event_posts
for each row execute function public.set_updated_at();

drop trigger if exists trg_faq_items_updated_at on public.faq_items;
create trigger trg_faq_items_updated_at
before update on public.faq_items
for each row execute function public.set_updated_at();

drop trigger if exists trg_contact_leads_updated_at on public.contact_leads;
create trigger trg_contact_leads_updated_at
before update on public.contact_leads
for each row execute function public.set_updated_at();

drop trigger if exists trg_b2b_quote_requests_updated_at on public.b2b_quote_requests;
create trigger trg_b2b_quote_requests_updated_at
before update on public.b2b_quote_requests
for each row execute function public.set_updated_at();

drop trigger if exists trg_job_posts_updated_at on public.job_posts;
create trigger trg_job_posts_updated_at
before update on public.job_posts
for each row execute function public.set_updated_at();

drop trigger if exists trg_job_applications_updated_at on public.job_applications;
create trigger trg_job_applications_updated_at
before update on public.job_applications
for each row execute function public.set_updated_at();

drop trigger if exists trg_redirect_links_updated_at on public.redirect_links;
create trigger trg_redirect_links_updated_at
before update on public.redirect_links
for each row execute function public.set_updated_at();

alter table public.admin_profiles enable row level security;
alter table public.site_pages enable row level security;
alter table public.media_assets enable row level security;
alter table public.banners enable row level security;
alter table public.experience_categories enable row level security;
alter table public.experiences enable row level security;
alter table public.ticket_products enable row level security;
alter table public.event_posts enable row level security;
alter table public.faq_items enable row level security;
alter table public.contact_leads enable row level security;
alter table public.b2b_quote_requests enable row level security;
alter table public.job_posts enable row level security;
alter table public.job_applications enable row level security;
alter table public.redirect_links enable row level security;
alter table public.site_settings enable row level security;
alter table public.audit_logs enable row level security;

drop policy if exists "Public can read published pages" on public.site_pages;
create policy "Public can read published pages"
on public.site_pages for select
using (status = 'published');

drop policy if exists "Public can read active published banners" on public.banners;
create policy "Public can read active published banners"
on public.banners for select
using (
  status = 'published'
  and (starts_at is null or starts_at <= now())
  and (ends_at is null or ends_at >= now())
);

drop policy if exists "Public can read published experience categories" on public.experience_categories;
create policy "Public can read published experience categories"
on public.experience_categories for select
using (status = 'published');

drop policy if exists "Public can read published experiences" on public.experiences;
create policy "Public can read published experiences"
on public.experiences for select
using (status = 'published');

drop policy if exists "Public can read published ticket products" on public.ticket_products;
create policy "Public can read published ticket products"
on public.ticket_products for select
using (status = 'published');

drop policy if exists "Public can read published event posts" on public.event_posts;
create policy "Public can read published event posts"
on public.event_posts for select
using (status = 'published');

drop policy if exists "Public can read published FAQ items" on public.faq_items;
create policy "Public can read published FAQ items"
on public.faq_items for select
using (status = 'published');

drop policy if exists "Public can read published job posts" on public.job_posts;
create policy "Public can read published job posts"
on public.job_posts for select
using (status = 'published');

drop policy if exists "Public can read active redirect links" on public.redirect_links;
create policy "Public can read active redirect links"
on public.redirect_links for select
using (is_active = true);

drop policy if exists "Public can submit contact leads" on public.contact_leads;
create policy "Public can submit contact leads"
on public.contact_leads for insert
with check (true);

drop policy if exists "Public can submit B2B quote requests" on public.b2b_quote_requests;
create policy "Public can submit B2B quote requests"
on public.b2b_quote_requests for insert
with check (true);

drop policy if exists "Public can submit job applications" on public.job_applications;
create policy "Public can submit job applications"
on public.job_applications for insert
with check (true);

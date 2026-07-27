# Jikkei Database Schema

This document must be updated whenever any file in `migrations/` changes.

## Migration Files

1. `migrations/001_create_enums_and_helpers.sql`
2. `migrations/002_create_core_tables.sql`
3. `migrations/003_create_indexes_triggers_and_policies.sql`
4. `migrations/004_add_job_application_cv_url.sql`
5. `migrations/005_create_admin_accounts.sql`
6. `migrations/006_seed_public_content.sql`
7. `migrations/007_add_event_post_sample_image_url.sql`
8. `migrations/008_add_banner_sample_image_url.sql`
9. `migrations/009_add_admin_sessions_and_experience_images.sql`

## Enums

### `public.content_status`

Values: `draft`, `published`, `archived`

Used by public-facing content tables.

### `public.lead_status`

Values: `new`, `assigned`, `contacted`, `quoted`, `won`, `lost`, `pending`

Used by contact and B2B lead tables.

### `public.admin_role`

Values: `owner`, `content_editor`, `marketing`, `support`, `viewer`

Used by `admin_profiles`.

## Helper Functions

### `public.set_updated_at()`

Trigger function that writes `now()` into `updated_at` before row updates.

## Seed Data

`migrations/006_seed_public_content.sql` is idempotent and can be rerun from Supabase SQL Editor. It seeds sample public content for experience categories, experiences, ticket products, event posts, FAQ items, job posts and the default booking redirect link.

`migrations/007_add_event_post_sample_image_url.sql` adds temporary remote image URL support for event/news cards and backfills the sample event rows.

`migrations/008_add_banner_sample_image_url.sql` adds temporary remote image URL support for banners and seeds the default home hero banner.

## Tables

### `admin_profiles`

Stores internal admin identity and role metadata. The primary key references `auth.users(id)`.

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | Primary key, references `auth.users(id)` |
| `full_name` | `text` | Required |
| `role` | `public.admin_role` | Default `owner` |
| `status` | `text` | Default `active` |
| `last_login_at` | `timestamptz` | Nullable |
| `created_at` | `timestamptz` | Default `now()` |
| `updated_at` | `timestamptz` | Auto-updated by trigger |

### `admin_accounts`

Stores simple website admin login accounts for the admin area.

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | Primary key |
| `email` | `text` | Required, unique |
| `password_hash` | `text` | SHA-256 password hash |
| `full_name` | `text` | Required |
| `role` | `public.admin_role` | Default `owner` |
| `status` | `text` | Default `active` |
| `last_login_at` | `timestamptz` | Nullable |
| `created_at` | `timestamptz` | Default `now()` |
| `updated_at` | `timestamptz` | Auto-updated by trigger |

Seed account:

- `id`: `11111111-1111-4111-8111-111111111111`
- `email`: `jikkei@dev.com`
- `password`: `hash`
- `access_token_ttl`: `12h`

### `admin_sessions`

Stores server-side, revocable admin sessions. The browser receives only an opaque session token in a `HttpOnly` cookie; this table stores its SHA-256 hash and the CSRF-token hash.

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | Primary key |
| `admin_account_id` | `uuid` | Required, references `admin_accounts(id)` with cascade delete |
| `token_hash` | `text` | Required, unique; opaque browser session token hash |
| `csrf_token_hash` | `text` | Required; validated for unsafe admin requests |
| `expires_at` | `timestamptz` | Required |
| `revoked_at` | `timestamptz` | Nullable; set on logout/invalid session |
| `created_at` | `timestamptz` | Default `now()` |

Index: partial `idx_admin_sessions_active_account` on active sessions.

### `site_pages`

Stores editable website pages and SEO metadata.

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | Primary key |
| `slug` | `text` | Required, unique |
| `title` | `text` | Required |
| `description` | `text` | Nullable |
| `meta_title` | `text` | Nullable |
| `meta_description` | `text` | Nullable |
| `status` | `public.content_status` | Default `draft` |
| `published_at` | `timestamptz` | Nullable |
| `created_by` | `uuid` | References `admin_profiles(id)` |
| `updated_by` | `uuid` | References `admin_profiles(id)` |
| `created_at` | `timestamptz` | Default `now()` |
| `updated_at` | `timestamptz` | Auto-updated by trigger |

### `media_assets`

Stores file metadata for images, videos, CVs and other uploaded assets.

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | Primary key |
| `bucket` | `text` | Default `public` |
| `path` | `text` | Required |
| `alt_text` | `text` | Nullable |
| `mime_type` | `text` | Nullable |
| `size_bytes` | `integer` | Nullable, non-negative |
| `width` | `integer` | Nullable, non-negative |
| `height` | `integer` | Nullable, non-negative |
| `uploaded_by` | `uuid` | References `admin_profiles(id)` |
| `created_at` | `timestamptz` | Default `now()` |

Unique constraint: `(bucket, path)`.

### `banners`

Stores hero banners, campaign banners and popup/banner placements.

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | Primary key |
| `title` | `text` | Required |
| `subtitle` | `text` | Nullable |
| `image_asset_id` | `uuid` | References `media_assets(id)` |
| `sample_image_url` | `text` | Nullable, temporary remote image URL for sample banner/home hero content |
| `cta_label` | `text` | Nullable |
| `cta_url` | `text` | Nullable |
| `placement` | `text` | Default `home_hero` |
| `sort_order` | `integer` | Default `0` |
| `starts_at` | `timestamptz` | Nullable |
| `ends_at` | `timestamptz` | Nullable |
| `status` | `public.content_status` | Default `draft` |
| `created_at` | `timestamptz` | Default `now()` |
| `updated_at` | `timestamptz` | Auto-updated by trigger |

### `experience_categories`

Groups public attractions and services.

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | Primary key |
| `name` | `text` | Required |
| `slug` | `text` | Required, unique |
| `description` | `text` | Nullable |
| `sort_order` | `integer` | Default `0` |
| `status` | `public.content_status` | Default `published` |
| `created_at` | `timestamptz` | Default `now()` |
| `updated_at` | `timestamptz` | Auto-updated by trigger |

### `experiences`

Stores attractions, play zones, F&B services and visitor amenities.

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | Primary key |
| `category_id` | `uuid` | References `experience_categories(id)` |
| `name` | `text` | Required |
| `slug` | `text` | Required, unique |
| `summary` | `text` | Nullable |
| `description` | `text` | Nullable |
| `cover_asset_id` | `uuid` | References `media_assets(id)` |
| `sample_image_url` | `text` | Nullable, temporary remote image URL for sample public content |
| `age_range` | `text` | Nullable |
| `location_label` | `text` | Nullable |
| `duration_minutes` | `integer` | Nullable, non-negative |
| `is_featured` | `boolean` | Default `false` |
| `sort_order` | `integer` | Default `0` |
| `status` | `public.content_status` | Default `draft` |
| `created_at` | `timestamptz` | Default `now()` |
| `updated_at` | `timestamptz` | Auto-updated by trigger |

### `experience_images`

Stores up to five Cloudinary image records for each experience. Images are uploaded from the protected backend; Cloudinary credentials never reach the client.

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | Primary key |
| `experience_id` | `uuid` | Required, references `experiences(id)` with cascade delete |
| `cloudinary_public_id` | `text` | Required, unique; used for Cloudinary deletion |
| `secure_url` | `text` | Required Cloudinary HTTPS delivery URL |
| `width`, `height`, `bytes`, `format` | metadata | Nullable image metadata |
| `sort_order` | `integer` | Required from `0` to `4`; unique within one experience |
| `created_at` | `timestamptz` | Default `now()` |

The `trg_experience_images_limit` trigger executes `public.enforce_experience_image_limit()` and rejects a sixth image. Public read access is limited to images whose parent experience is published; service-role backend access manages all rows.

### `ticket_products`

Stores visible ticket and combo information. Booking and payment are redirect-only.

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | Primary key |
| `name` | `text` | Required |
| `description` | `text` | Nullable |
| `price_amount` | `numeric(12,2)` | Required, non-negative |
| `currency` | `text` | Default `VND` |
| `conditions` | `text` | Nullable |
| `booking_url` | `text` | Nullable |
| `sort_order` | `integer` | Default `0` |
| `status` | `public.content_status` | Default `draft` |
| `created_at` | `timestamptz` | Default `now()` |
| `updated_at` | `timestamptz` | Auto-updated by trigger |

### `event_posts`

Stores news, events, promotions and campaign content.

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | Primary key |
| `title` | `text` | Required |
| `slug` | `text` | Required, unique |
| `summary` | `text` | Nullable |
| `body` | `text` | Nullable |
| `cover_asset_id` | `uuid` | References `media_assets(id)` |
| `event_start_at` | `timestamptz` | Nullable |
| `event_end_at` | `timestamptz` | Nullable |
| `promotion_label` | `text` | Nullable |
| `sample_image_url` | `text` | Nullable, temporary remote image URL for sample event/news content |
| `status` | `public.content_status` | Default `draft` |
| `published_at` | `timestamptz` | Nullable |
| `created_at` | `timestamptz` | Default `now()` |
| `updated_at` | `timestamptz` | Auto-updated by trigger |

### `faq_items`

Stores public FAQ content.

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | Primary key |
| `question` | `text` | Required |
| `answer` | `text` | Required |
| `category` | `text` | Nullable |
| `sort_order` | `integer` | Default `0` |
| `status` | `public.content_status` | Default `published` |
| `created_at` | `timestamptz` | Default `now()` |
| `updated_at` | `timestamptz` | Auto-updated by trigger |

### `contact_leads`

Stores general contact/support leads.

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | Primary key |
| `full_name` | `text` | Required |
| `email` | `text` | Nullable |
| `phone` | `text` | Nullable |
| `request_type` | `text` | Default `general` |
| `message` | `text` | Required |
| `source_url` | `text` | Nullable |
| `campaign_source` | `text` | Nullable |
| `status` | `public.lead_status` | Default `new` |
| `assigned_to` | `uuid` | References `admin_profiles(id)` |
| `created_at` | `timestamptz` | Default `now()` |
| `updated_at` | `timestamptz` | Auto-updated by trigger |

### `b2b_quote_requests`

Stores quote requests for groups, schools, travel companies and corporate events.

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | Primary key |
| `organization_name` | `text` | Required |
| `contact_name` | `text` | Required |
| `email` | `text` | Nullable |
| `phone` | `text` | Required |
| `request_type` | `text` | Default `group_visit` |
| `expected_date` | `date` | Nullable |
| `guest_count` | `integer` | Nullable, must be positive |
| `fnb_required` | `boolean` | Default `false` |
| `message` | `text` | Nullable |
| `status` | `public.lead_status` | Default `new` |
| `assigned_to` | `uuid` | References `admin_profiles(id)` |
| `created_at` | `timestamptz` | Default `now()` |
| `updated_at` | `timestamptz` | Auto-updated by trigger |

### `job_posts`

Stores career postings.

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | Primary key |
| `title` | `text` | Required |
| `slug` | `text` | Required, unique |
| `department` | `text` | Nullable |
| `location` | `text` | Nullable |
| `employment_type` | `text` | Nullable |
| `description` | `text` | Nullable |
| `requirements` | `text` | Nullable |
| `benefits` | `text` | Nullable |
| `status` | `public.content_status` | Default `draft` |
| `published_at` | `timestamptz` | Nullable |
| `created_at` | `timestamptz` | Default `now()` |
| `updated_at` | `timestamptz` | Auto-updated by trigger |

### `job_applications`

Stores candidate submissions.

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | Primary key |
| `job_post_id` | `uuid` | References `job_posts(id)` |
| `full_name` | `text` | Required |
| `email` | `text` | Required |
| `phone` | `text` | Nullable |
| `cv_asset_id` | `uuid` | References `media_assets(id)` |
| `cv_url` | `text` | Nullable, external CV/portfolio link |
| `cover_note` | `text` | Nullable |
| `status` | `text` | Default `new` |
| `created_at` | `timestamptz` | Default `now()` |
| `updated_at` | `timestamptz` | Auto-updated by trigger |

### `redirect_links`

Stores named external links, especially ticket booking redirect URLs.

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | Primary key |
| `key` | `text` | Required, unique |
| `label` | `text` | Required |
| `target_url` | `text` | Required |
| `description` | `text` | Nullable |
| `is_active` | `boolean` | Default `true` |
| `created_at` | `timestamptz` | Default `now()` |
| `updated_at` | `timestamptz` | Auto-updated by trigger |

### `site_settings`

Stores small structured configuration values.

| Column | Type | Notes |
|---|---|---|
| `key` | `text` | Primary key |
| `value` | `jsonb` | Required |
| `description` | `text` | Nullable |
| `updated_by` | `uuid` | References `admin_profiles(id)` |
| `updated_at` | `timestamptz` | Default `now()` |

### `audit_logs`

Stores internal admin actions.

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | Primary key |
| `actor_id` | `uuid` | References `admin_profiles(id)` |
| `action` | `text` | Required |
| `entity_table` | `text` | Required |
| `entity_id` | `uuid` | Nullable |
| `metadata` | `jsonb` | Default `{}` |
| `created_at` | `timestamptz` | Default `now()` |

## Indexes, Triggers And Public RLS Policies

`003_create_indexes_triggers_and_policies.sql` creates indexes for common public listing and admin review queries, creates `updated_at` triggers and enables row level security on all tables.

`009_add_admin_sessions_and_experience_images.sql` adds the revocable admin-session store, the Cloudinary image-gallery table, its five-image guard trigger, indexes and RLS policies.

The policy section drops existing policies with the same names before creating them again, so the file can be re-run safely during early development.

## Public RLS Policies

Published public content can be read by anonymous users. Public insert is allowed for `contact_leads`, `b2b_quote_requests` and `job_applications`.

Admin write operations should go through the backend service role or future authenticated admin policies.

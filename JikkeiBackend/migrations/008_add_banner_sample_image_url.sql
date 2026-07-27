-- Add temporary remote image URL support for banners/home hero.

alter table public.banners
add column if not exists sample_image_url text;

insert into public.banners (
  id,
  title,
  subtitle,
  cta_label,
  cta_url,
  placement,
  sort_order,
  status,
  sample_image_url
)
values (
  '88888888-8888-4888-8888-888888888888',
  'Jikkei Park Experience',
  'Một website giới thiệu rõ ràng cho hành trình vui chơi trọn ngày.',
  'Khám phá trải nghiệm',
  '/trai-nghiem',
  'home_hero',
  1,
  'published',
  'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=80'
)
on conflict (id) do update set
  title = excluded.title,
  subtitle = excluded.subtitle,
  cta_label = excluded.cta_label,
  cta_url = excluded.cta_url,
  placement = excluded.placement,
  sort_order = excluded.sort_order,
  status = excluded.status,
  sample_image_url = excluded.sample_image_url;

-- Add temporary remote image URL support for event/news cards.

alter table public.event_posts
add column if not exists sample_image_url text;

update public.event_posts
set sample_image_url = 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80'
where slug = 'summer-play-week'
  and sample_image_url is null;

update public.event_posts
set sample_image_url = 'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1200&q=80'
where slug = 'school-group-day'
  and sample_image_url is null;

-- JikkeiBackend migration 001
-- Run this first in Supabase SQL Editor.

create extension if not exists "pgcrypto";

do $$
begin
  create type public.content_status as enum ('draft', 'published', 'archived');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.lead_status as enum ('new', 'assigned', 'contacted', 'quoted', 'won', 'lost', 'pending');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.admin_role as enum ('owner', 'content_editor', 'marketing', 'support', 'viewer');
exception
  when duplicate_object then null;
end $$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

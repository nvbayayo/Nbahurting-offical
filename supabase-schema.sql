-- Run this in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.products (
 id uuid primary key default gen_random_uuid(),
 game text not null,
 name text not null,
 description text default '',
 price_inr numeric(10,2) not null check (price_inr >= 0),
 active boolean not null default true,
 sort_order integer not null default 0,
 created_at timestamptz not null default now()
);

create table if not exists public.orders (
 id uuid primary key default gen_random_uuid(),
 order_code text unique not null,
 product_id uuid references public.products(id) on delete set null,
 game text not null,
 product_name text not null,
 amount_inr numeric(10,2) not null,
 player_id text not null,
 server_id text default '',
 customer_name text not null,
 contact text not null,
 utr text,
 proof_path text,
 status text not null default 'Awaiting payment',
 payment_status text not null default 'Unpaid',
 created_at timestamptz not null default now()
);

alter table public.products enable row level security;
alter table public.orders enable row level security;
-- No anon/authenticated table policies: all writes/reads go through server API
-- using the service role key, which must never be exposed to the browser.

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('payment-proofs','payment-proofs',false,4194304,array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public=false,file_size_limit=4194304,allowed_mime_types=array['image/jpeg','image/png','image/webp'];

-- The service role API generates signed upload and view URLs for this private bucket.
insert into public.products(game,name,description,price_inr,sort_order) values
('Mobile Legends','86 Diamonds','Diamond top-up pack',85,1),
('Mobile Legends','172 Diamonds','Diamond top-up pack',170,2),
('Mobile Legends','257 Diamonds','Diamond top-up pack',250,3),
('Mobile Legends','344 Diamonds','Diamond top-up pack',335,4),
('Mobile Legends','429 Diamonds','Diamond top-up pack',415,5),
('Mobile Legends','514 Diamonds','Diamond top-up pack',495,6),
('Mobile Legends','Weekly Diamond Pass','Weekly pass',165,7),
('Mobile Legends','Twilight Pass','Special pass',790,8)
on conflict do nothing;

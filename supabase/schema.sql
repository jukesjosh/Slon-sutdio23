-- =====================================================
-- Salon Niche - Supabase Schema
-- Run this in your Supabase SQL Editor
-- =====================================================

-- Contact form submissions
create table if not exists contact_submissions (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now(),
  name text not null,
  email text not null,
  phone text,
  service text,
  message text not null,
  status text default 'new' check (status in ('new', 'read', 'replied'))
);

-- Dynamic site content (overrides site-config defaults)
create table if not exists site_content (
  id uuid default gen_random_uuid() primary key,
  updated_at timestamptz default now(),
  section text not null unique,
  data jsonb not null
);

-- Site settings
create table if not exists site_settings (
  id uuid default gen_random_uuid() primary key,
  updated_at timestamptz default now(),
  key text not null unique,
  value jsonb not null
);

-- =====================================================
-- Row Level Security
-- =====================================================

alter table contact_submissions enable row level security;
alter table site_content enable row level security;
alter table site_settings enable row level security;

-- =====================================================
-- Policies: authenticated users (admin) can access all
-- =====================================================

create policy "Auth users can read submissions"
  on contact_submissions for select
  using (auth.role() = 'authenticated');

create policy "Auth users can update submissions"
  on contact_submissions for update
  using (auth.role() = 'authenticated');

create policy "Auth users can manage content"
  on site_content for all
  using (auth.role() = 'authenticated');

create policy "Auth users can manage settings"
  on site_settings for all
  using (auth.role() = 'authenticated');

-- Public can insert contact form submissions
create policy "Public can submit contact forms"
  on contact_submissions for insert
  with check (true);

-- =====================================================
-- Indexes for performance
-- =====================================================

create index if not exists idx_submissions_status on contact_submissions(status);
create index if not exists idx_submissions_created on contact_submissions(created_at desc);
create index if not exists idx_content_section on site_content(section);
create index if not exists idx_settings_key on site_settings(key);

-- =====================================================
-- Storage bucket (run separately in Storage UI or use this)
-- =====================================================
-- Go to Storage > New Bucket
-- Name: salon-media
-- Public: true
-- File size limit: 10MB
-- Allowed MIME types: image/jpeg, image/png, image/webp, image/gif

-- =====================================================
-- Bookings
-- =====================================================

create table if not exists bookings (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now(),
  client_name text not null,
  client_email text not null,
  client_phone text,
  service_id text not null,
  service_name text not null,
  service_category text not null,
  stylist_id text not null,
  stylist_name text not null,
  pricing_tier text not null,
  appointment_date date not null,
  appointment_time text not null,
  duration_minutes integer not null,
  price numeric(10,2) not null,
  notes text,
  status text default 'pending' check (status in ('pending', 'confirmed', 'cancelled', 'completed')),
  add_ons text[]
);

-- Gift card purchases
create table if not exists gift_card_purchases (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now(),
  purchaser_name text not null,
  purchaser_email text not null,
  recipient_name text not null,
  recipient_email text not null,
  amount numeric(10,2) not null,
  personal_message text,
  code text unique not null,
  redeemed boolean default false,
  redeemed_at timestamptz
);

-- RLS
alter table bookings enable row level security;
alter table gift_card_purchases enable row level security;

create policy "Public can insert bookings" on bookings for insert with check (true);
create policy "Auth users can manage bookings" on bookings for all using (auth.role() = 'authenticated');
create policy "Public can purchase gift cards" on gift_card_purchases for insert with check (true);
create policy "Auth users can manage gift cards" on gift_card_purchases for all using (auth.role() = 'authenticated');

-- Indexes
create index if not exists bookings_date_idx on bookings(appointment_date);
create index if not exists bookings_status_idx on bookings(status);
create index if not exists bookings_stylist_idx on bookings(stylist_id);

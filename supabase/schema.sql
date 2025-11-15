create table if not exists app_users (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text unique not null,
  password_hash text not null,
  role text default 'customer',
  created_at timestamptz default now()
);

create table if not exists plans (
  id text primary key,
  title text not null,
  category text not null,
  price_monthly integer not null,
  price_quarterly integer not null,
  price_yearly integer not null,
  old_price integer not null,
  sold integer default 0,
  seller text not null,
  logo text not null,
  description text not null,
  features jsonb default '[]'::jsonb
);

create table if not exists orders (
  id bigint generated always as identity primary key,
  customer_name text not null,
  customer_email text,
  whatsapp_phone text not null,
  items jsonb not null,
  total_amount integer not null,
  promo_code text,
  payment_method text default 'UPI',
  utr_number text,
  status text default 'pending_verification',
  verified_by text,
  delivered_credentials text,
  verified_at timestamptz,
  created_at timestamptz default now()
);

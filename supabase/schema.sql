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
  whatsapp_phone text not null,
  items jsonb not null,
  total_amount integer not null,
  promo_code text,
  status text default 'pending_whatsapp',
  created_at timestamptz default now()
);

create extension if not exists "pgcrypto";

create table users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null unique,
  password_hash text not null,
  role text not null check (role in ('owner', 'admin', 'operator')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table dishes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  category text,
  price_cents integer not null check (price_cents >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table dish_components (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  component_type text not null check (component_type in ('portion', 'ingredient', 'add_on')),
  base_price_cents integer not null default 0 check (base_price_cents >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (name, component_type)
);

create table dish_component_options (
  id uuid primary key default gen_random_uuid(),
  dish_id uuid not null references dishes(id) on delete cascade,
  dish_component_id uuid not null references dish_components(id),
  display_name text,
  min_quantity integer not null default 0 check (min_quantity >= 0),
  max_quantity integer not null default 1 check (max_quantity >= 0),
  default_quantity integer not null default 0 check (default_quantity >= 0),
  additional_price_cents integer not null default 0 check (additional_price_cents >= 0),
  is_required boolean not null default false,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (dish_id, dish_component_id),
  check (min_quantity <= max_quantity),
  check (default_quantity between min_quantity and max_quantity)
);

create table menus (
  id uuid primary key default gen_random_uuid(),
  service_date date not null unique,
  status text not null default 'draft' check (status in ('draft', 'published', 'closed')),
  title text,
  notes text,
  reservations_open_at timestamptz,
  reservations_close_at timestamptz,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (
    reservations_open_at is null
    or reservations_close_at is null
    or reservations_open_at < reservations_close_at
  )
);

create table menu_items (
  id uuid primary key default gen_random_uuid(),
  menu_id uuid not null references menus(id) on delete cascade,
  dish_id uuid not null references dishes(id),
  price_cents integer not null check (price_cents >= 0),
  planned_quantity integer not null default 0 check (planned_quantity >= 0),
  available_quantity integer check (available_quantity is null or available_quantity >= 0),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (menu_id, dish_id)
);

create table customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (phone)
);

create table reservations (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references customers(id),
  menu_item_id uuid not null references menu_items(id),
  quantity integer not null check (quantity > 0),
  total_cents integer not null check (total_cents >= 0),
  requested_deposit_cents integer not null default 0 check (requested_deposit_cents >= 0),
  status text not null default 'pending_payment' check (status in ('pending_payment', 'pending_payment_review', 'confirmed', 'payment_rejected', 'cancelled', 'fulfilled')),
  pickup_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (requested_deposit_cents <= total_cents)
);

create table reservation_customizations (
  id uuid primary key default gen_random_uuid(),
  reservation_id uuid not null references reservations(id) on delete cascade,
  dish_component_option_id uuid not null references dish_component_options(id),
  quantity integer not null check (quantity >= 0),
  unit_price_delta_cents integer not null default 0 check (unit_price_delta_cents >= 0),
  created_at timestamptz not null default now(),
  unique (reservation_id, dish_component_option_id)
);

create table reservation_payments (
  id uuid primary key default gen_random_uuid(),
  reservation_id uuid not null references reservations(id) on delete cascade,
  method text not null check (method in ('transfer', 'cash', 'card_terminal', 'other')),
  amount_cents integer not null check (amount_cents > 0),
  reference text,
  proof_url text,
  status text not null default 'pending_review' check (status in ('pending_review', 'confirmed', 'rejected')),
  reviewed_by uuid references users(id),
  reviewed_at timestamptz,
  review_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (
    (status = 'pending_review' and reviewed_by is null and reviewed_at is null)
    or (status in ('confirmed', 'rejected') and reviewed_by is not null and reviewed_at is not null)
  )
);

create table sales_points (
  id uuid primary key default gen_random_uuid(),
  business_name text not null,
  contact_name text not null,
  contact_phone text not null,
  address text not null,
  latitude numeric(9, 6),
  longitude numeric(9, 6),
  status text not null default 'active' check (status in ('active', 'paused', 'inactive')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table partner_requests (
  id uuid primary key default gen_random_uuid(),
  business_name text not null,
  contact_name text not null,
  contact_phone text not null,
  address text,
  message text,
  status text not null default 'new' check (status in ('new', 'contacted', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table production_plans (
  id uuid primary key default gen_random_uuid(),
  service_date date not null unique,
  status text not null default 'draft' check (status in ('draft', 'approved', 'in_progress', 'completed', 'cancelled')),
  notes text,
  created_by uuid references users(id),
  approved_by uuid references users(id),
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table production_plan_items (
  id uuid primary key default gen_random_uuid(),
  production_plan_id uuid not null references production_plans(id) on delete cascade,
  dish_id uuid not null references dishes(id),
  planned_quantity integer not null check (planned_quantity >= 0),
  produced_quantity integer check (produced_quantity is null or produced_quantity >= 0),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (production_plan_id, dish_id)
);

create table distribution_allocations (
  id uuid primary key default gen_random_uuid(),
  production_plan_id uuid not null references production_plans(id) on delete cascade,
  sales_point_id uuid not null references sales_points(id),
  dish_id uuid not null references dishes(id),
  planned_quantity integer not null default 0 check (planned_quantity >= 0),
  sent_quantity integer not null default 0 check (sent_quantity >= 0),
  adjusted_quantity integer not null default 0,
  adjustment_reason text,
  status text not null default 'planned' check (status in ('planned', 'sent', 'adjusted', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (production_plan_id, sales_point_id, dish_id)
);

create table audit_events (
  id uuid primary key default gen_random_uuid(),
  actor_user_id uuid references users(id),
  entity_type text not null,
  entity_id uuid,
  action text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index idx_menu_items_menu_id on menu_items(menu_id);
create index idx_dish_component_options_dish_id on dish_component_options(dish_id);
create index idx_reservations_status on reservations(status);
create index idx_reservation_payments_status on reservation_payments(status);
create index idx_sales_points_status on sales_points(status);
create index idx_distribution_allocations_plan on distribution_allocations(production_plan_id);
create index idx_audit_events_entity on audit_events(entity_type, entity_id);

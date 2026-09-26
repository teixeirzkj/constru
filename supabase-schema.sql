-- Construpiso — esquema Supabase (PostgreSQL)
-- Espelha as tabelas usadas em cp-data.js. RLS: clientes anônimos só podem INSERIR orçamentos/pedidos; leitura apenas para a equipe.

create type user_role as enum ('Administrador','Gerente','Funcionário');
create type order_status as enum ('Aguardando pagamento','Pago','Em preparação','Enviado','Entregue','Cancelado');
create type quote_status as enum ('Novo','Em análise','Em contato','Orçamento enviado','Agendado','Concluído','Cancelado');

create table users (
  id uuid primary key references auth.users on delete cascade,
  name text not null, email text unique not null,
  role user_role not null default 'Funcionário',
  perms text[] not null default '{}', active boolean not null default true,
  created_at timestamptz default now()
);
create table categories (id text primary key, name text not null, image_url text, created_at timestamptz default now());
create table products (
  id bigserial primary key, sku text unique not null, name text not null,
  category_id text references categories(id) on delete set null, brand text, description text,
  cost numeric(12,2), price numeric(12,2) not null, promo_price numeric(12,2),
  stock int not null default 0, min_stock int not null default 0,
  images text[] default '{}', weight text, dimensions text,
  featured boolean default false, status text default 'ativo',
  rating numeric(2,1) default 5, reviews int default 0, created_at timestamptz default now()
);
create table customers (
  id bigserial primary key, name text not null, whatsapp text, email text unique, doc text, city text,
  auth_id uuid references auth.users, created_at timestamptz default now()
);
create table payment_methods (id text primary key, label text not null, enabled boolean default true, provider text);
create table orders (
  id bigserial primary key, customer_id bigint references customers(id),
  total numeric(12,2) not null, payment_method text references payment_methods(id),
  status order_status not null default 'Aguardando pagamento',
  address jsonb, gateway_ref text, created_at timestamptz default now()
);
create table order_items (
  id bigserial primary key, order_id bigint references orders(id) on delete cascade,
  product_id bigint references products(id), name text, qty int not null, unit_price numeric(12,2) not null
);
create view sales as select o.*, (select sum(qty) from order_items i where i.order_id = o.id) as units
  from orders o where o.status in ('Pago','Em preparação','Enviado','Entregue');
create table inventory (product_id bigint primary key references products(id) on delete cascade, quantity int not null default 0, updated_at timestamptz default now());
create table inventory_movements (
  id bigserial primary key, product_id bigint references products(id) on delete cascade,
  type text check (type in ('Entrada','Saída')), qty int not null, note text,
  user_id uuid references users(id), created_at timestamptz default now()
);
create table quote_requests (
  id bigserial primary key, name text not null, whatsapp text not null, email text, city text,
  client_type text, service text, products text, desired_date date, desired_time text,
  notes text, file_url text, status quote_status not null default 'Novo', created_at timestamptz default now()
);
create table appointments (
  id bigserial primary key, quote_request_id bigint references quote_requests(id) on delete cascade,
  customer_name text, whatsapp text, starts_at timestamptz not null, service text, products text,
  status quote_status default 'Agendado', created_at timestamptz default now()
);
create table settings (key text primary key, value jsonb not null, updated_at timestamptz default now());

-- RLS
alter table quote_requests enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table customers enable row level security;
alter table products enable row level security;

create function is_staff() returns boolean language sql stable as
  $$ select exists(select 1 from users where id = auth.uid() and active) $$;

create policy "public can submit quotes" on quote_requests for insert to anon, authenticated with check (status = 'Novo');
create policy "staff read quotes" on quote_requests for select using (is_staff());
create policy "staff update quotes" on quote_requests for update using (is_staff());
create policy "public read active products" on products for select using (status = 'ativo' or is_staff());
create policy "staff write products" on products for all using (is_staff()) with check (is_staff());
create policy "customer own orders" on orders for select using (is_staff() or customer_id in (select id from customers where auth_id = auth.uid()));
create policy "staff manage orders" on orders for update using (is_staff());
create policy "staff read customers" on customers for select using (is_staff() or auth_id = auth.uid());
-- Pedidos devem ser criados por uma Edge Function (valida preço/estoque no servidor e chama o gateway).

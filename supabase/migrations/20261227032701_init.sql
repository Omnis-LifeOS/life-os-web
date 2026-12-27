-- Schema ban đầu theo lifeos-mobile/ARCHITECTURE.md, mục 5 và 6.
-- Mọi khoá ngoại nội bộ đều kèm user_id, để không trỏ được sang dữ liệu người khác.

create table public.items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  type text not null,
  -- Trùng với AREAS trong packages/core. Để trống với ghi chú trong inbox.
  area text check (area in ('work', 'finance', 'health', 'relationships', 'home', 'experiences')),
  title text not null default '',
  body_json jsonb,
  body_text text,
  status text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (id, user_id)
);

create table public.links (
  from_item_id uuid not null,
  to_item_id uuid not null,
  kind text not null default 'related',
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  primary key (from_item_id, to_item_id, kind),
  foreign key (from_item_id, user_id) references public.items (id, user_id) on delete cascade,
  foreign key (to_item_id, user_id) references public.items (id, user_id) on delete cascade
);

create table public.tags (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (id, user_id)
);

-- Tên tag chỉ cần duy nhất trong số các tag chưa xoá.
create unique index tags_user_name_key on public.tags (user_id, name) where deleted_at is null;

create table public.item_tags (
  item_id uuid not null,
  tag_id uuid not null,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  primary key (item_id, tag_id),
  foreign key (item_id, user_id) references public.items (id, user_id) on delete cascade,
  foreign key (tag_id, user_id) references public.tags (id, user_id) on delete cascade
);

create table public.tasks (
  item_id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  project_id uuid,
  priority smallint,
  due_at timestamptz,
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  foreign key (item_id, user_id) references public.items (id, user_id) on delete cascade,
  foreign key (project_id, user_id) references public.items (id, user_id)
);

create table public.transactions (
  item_id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  -- Chưa có bảng accounts và categories, nên chưa đặt khoá ngoại.
  account_id uuid,
  amount numeric(18, 2) not null,
  currency text not null default 'VND',
  category_id uuid,
  occurred_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  foreign key (item_id, user_id) references public.items (id, user_id) on delete cascade
);

create table public.health_logs (
  item_id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  metric text not null,
  value numeric not null,
  unit text,
  measured_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  foreign key (item_id, user_id) references public.items (id, user_id) on delete cascade
);

create table public.contacts (
  item_id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  birthday date,
  cadence_days integer check (cadence_days > 0),
  last_contacted_at timestamptz,
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  foreign key (item_id, user_id) references public.items (id, user_id) on delete cascade
);

create table public.home_assets (
  item_id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  location text,
  maintenance_interval_days integer check (maintenance_interval_days > 0),
  next_due_at timestamptz,
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  foreign key (item_id, user_id) references public.items (id, user_id) on delete cascade
);

create table public.experiences (
  item_id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  state text,
  planned_at timestamptz,
  cost numeric(18, 2),
  rating smallint check (rating between 1 and 5),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  foreign key (item_id, user_id) references public.items (id, user_id) on delete cascade
);

create table public.reminders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  item_id uuid,
  rrule text,
  local_time time not null,
  timezone text not null default 'Asia/Ho_Chi_Minh',
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (id, user_id),
  foreign key (item_id, user_id) references public.items (id, user_id) on delete cascade
);

create table public.reminder_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  reminder_id uuid not null,
  due_at timestamptz not null,
  action text not null check (action in ('done', 'snoozed', 'skipped')),
  snoozed_until timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  foreign key (reminder_id, user_id) references public.reminders (id, user_id) on delete cascade
);

create table public.push_tokens (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  token text not null,
  platform text not null default 'android' check (platform in ('android')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (user_id, token)
);

-- updated_at do server đặt, kể cả khi client gửi giá trị khác.
create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- Trigger, index đồng bộ, RLS và quyền giống nhau cho mọi bảng.
-- Không cấp delete: app và web xoá mềm bằng deleted_at.
do $$
declare
  t text;
begin
  foreach t in array array[
    'items', 'links', 'tags', 'item_tags', 'tasks', 'transactions', 'health_logs',
    'contacts', 'home_assets', 'experiences', 'reminders', 'reminder_events', 'push_tokens'
  ]
  loop
    execute format(
      'create trigger set_updated_at before insert or update on public.%I
       for each row execute function public.set_updated_at()', t);
    execute format('create index %I on public.%I (user_id, updated_at)', t || '_sync_idx', t);
    execute format('alter table public.%I enable row level security', t);
    execute format(
      'create policy owner_all on public.%I for all to authenticated
       using ((select auth.uid()) = user_id)
       with check ((select auth.uid()) = user_id)', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select, insert, update on public.%I to authenticated', t);
  end loop;
end;
$$;

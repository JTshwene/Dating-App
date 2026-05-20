-- Enable necessary extensions
create extension if not exists "uuid-ossp";

-- Profiles table
create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade unique not null,
  name text not null,
  age integer not null check (age >= 18 and age <= 100),
  gender text not null check (gender in ('male', 'female', 'non-binary', 'other')),
  bio text default '',
  interests text[] default '{}',
  photos text[] default '{}',
  location text default '',
  looking_for text not null default 'everyone' check (looking_for in ('male', 'female', 'everyone')),
  is_premium boolean default false,
  premium_until timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Swipes table
create table public.swipes (
  id uuid primary key default gen_random_uuid(),
  swiper_id uuid references public.profiles(id) on delete cascade not null,
  swiped_id uuid references public.profiles(id) on delete cascade not null,
  direction text not null check (direction in ('left', 'right', 'super')),
  created_at timestamptz default now(),
  unique(swiper_id, swiped_id)
);

-- Matches table
create table public.matches (
  id uuid primary key default gen_random_uuid(),
  user1_id uuid references public.profiles(id) on delete cascade not null,
  user2_id uuid references public.profiles(id) on delete cascade not null,
  created_at timestamptz default now(),
  unique(user1_id, user2_id)
);

-- Messages table
create table public.messages (
  id uuid primary key default gen_random_uuid(),
  match_id uuid references public.matches(id) on delete cascade not null,
  sender_id uuid references public.profiles(id) on delete cascade not null,
  content text not null,
  read boolean default false,
  created_at timestamptz default now()
);

-- Payments table
create table public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  amount integer not null,
  currency text default 'XAF',
  payment_method text not null check (payment_method in ('orange_money', 'myzaka', 'smega')),
  status text default 'pending' check (status in ('pending', 'completed', 'failed')),
  phone_number text,
  plan text default 'premium_monthly',
  transaction_id text,
  created_at timestamptz default now()
);

-- RLS Policies
alter table public.profiles enable row level security;
alter table public.swipes enable row level security;
alter table public.matches enable row level security;
alter table public.messages enable row level security;
alter table public.payments enable row level security;

-- Profiles: anyone can view, users can only edit their own
create policy "Public profiles viewable" on public.profiles for select using (true);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = user_id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = user_id);

-- Swipes: users can only see/create their own
create policy "Users can view own swipes" on public.swipes for select using (auth.uid() = (select user_id from public.profiles where id = swiper_id));
create policy "Users can insert own swipes" on public.swipes for insert with check (auth.uid() = (select user_id from public.profiles where id = swiper_id));

-- Matches: users can see their own matches
create policy "Users can view own matches" on public.matches for select using (
  auth.uid() = (select user_id from public.profiles where id = user1_id) or
  auth.uid() = (select user_id from public.profiles where id = user2_id)
);

-- Messages: users can see messages in their matches
create policy "Users can view match messages" on public.messages for select using (
  exists (
    select 1 from public.matches m
    where m.id = match_id and (
      auth.uid() = (select user_id from public.profiles where id = m.user1_id) or
      auth.uid() = (select user_id from public.profiles where id = m.user2_id)
    )
  )
);
create policy "Users can send messages in matches" on public.messages for insert with check (
  auth.uid() = (select user_id from public.profiles where id = sender_id)
);

-- Payments
create policy "Users can view own payments" on public.payments for select using (
  auth.uid() = (select user_id from public.profiles where id = user_id)
);
create policy "Users can insert own payments" on public.payments for insert with check (
  auth.uid() = (select user_id from public.profiles where id = user_id)
);

-- Function to handle matches after swipe
create or replace function public.handle_swipe_match()
returns trigger as $$
begin
  if new.direction in ('right', 'super') then
    if exists (
      select 1 from public.swipes
      where swiper_id = new.swiped_id
        and swiped_id = new.swiper_id
        and direction in ('right', 'super')
    ) then
      insert into public.matches (user1_id, user2_id)
      values (least(new.swiper_id, new.swiped_id), greatest(new.swiper_id, new.swiped_id))
      on conflict do nothing;
    end if;
  end if;
  return new;
end;
$$ language plpgsql security definer;

create trigger on_swipe_check_match
  after insert on public.swipes
  for each row execute function public.handle_swipe_match();

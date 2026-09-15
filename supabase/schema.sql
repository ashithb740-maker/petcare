-- ==============================================================================
-- 🐾 PETCARE POSTGRESQL SCHEMA & ROW LEVEL SECURITY (RLS)
-- Master database migration script for Supabase
-- ==============================================================================

-- 1. Enable UUID Extension
create extension if not exists "uuid-ossp";

-- 2. Profiles Table (linked to auth.users)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  email text,
  phone text,
  avatar_url text,
  address text,
  emergency_contact text,
  preferred_language text default 'en',
  notification_preferences jsonb default '{"email": true, "push": true, "sms": false}'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Pets Table
create table if not exists public.pets (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  name text not null,
  photo_url text,
  species text not null check (species in ('Dog', 'Cat', 'Rabbit', 'Bird', 'Fish', 'Other')),
  breed text not null,
  gender text check (gender in ('Male', 'Female', 'Unknown')),
  date_of_birth date not null,
  weight numeric(5,2), -- in kg
  height numeric(5,2), -- in cm
  color text,
  microchip_number text,
  neutered boolean default false,
  medical_notes text,
  existing_conditions text,
  allergies text,
  previous_surgeries text,
  current_medications text,
  special_requirements text,
  vet_name text,
  vet_clinic text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. Health Records Table
create table if not exists public.health_records (
  id uuid default gen_random_uuid() primary key,
  pet_id uuid references public.pets on delete cascade not null,
  user_id uuid references auth.users on delete cascade not null,
  record_date date not null default current_date,
  record_type text not null check (record_type in ('checkup', 'surgery', 'lab_test', 'vaccination', 'dental', 'emergency', 'symptom', 'other')),
  title text not null,
  description text,
  veterinarian text,
  clinic text,
  notes text,
  document_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. Vaccinations Table
create table if not exists public.vaccinations (
  id uuid default gen_random_uuid() primary key,
  pet_id uuid references public.pets on delete cascade not null,
  user_id uuid references auth.users on delete cascade not null,
  vaccine_name text not null,
  administered_date date not null,
  next_due_date date,
  veterinarian text,
  clinic text,
  notes text,
  document_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. Medications Table
create table if not exists public.medications (
  id uuid default gen_random_uuid() primary key,
  pet_id uuid references public.pets on delete cascade not null,
  user_id uuid references auth.users on delete cascade not null,
  medication_name text not null,
  instructions text,
  dosage text,
  frequency text not null, -- e.g. Once daily, Twice daily, Every 8 hours
  start_date date not null,
  end_date date,
  veterinarian text,
  notes text,
  status text default 'active' check (status in ('active', 'completed', 'paused', 'discontinued')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 7. Feeding Schedules Table
create table if not exists public.feeding_schedules (
  id uuid default gen_random_uuid() primary key,
  pet_id uuid references public.pets on delete cascade not null,
  user_id uuid references auth.users on delete cascade not null,
  meal_name text not null, -- Breakfast, Lunch, Dinner, Treats
  time time not null,
  food_type text, -- Kibble, Wet food, Raw, Prescription
  portion text, -- e.g. '1.5 cups', '100g'
  notes text,
  recurring boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 8. Feeding Logs Table
create table if not exists public.feeding_logs (
  id uuid default gen_random_uuid() primary key,
  pet_id uuid references public.pets on delete cascade not null,
  user_id uuid references auth.users on delete cascade not null,
  schedule_id uuid references public.feeding_schedules on delete set null,
  meal_name text not null,
  completed_at timestamp with time zone default timezone('utc'::text, now()) not null,
  notes text
);

-- 9. Grooming Records Table
create table if not exists public.grooming_records (
  id uuid default gen_random_uuid() primary key,
  pet_id uuid references public.pets on delete cascade not null,
  user_id uuid references auth.users on delete cascade not null,
  grooming_type text not null check (grooming_type in ('bath', 'haircut', 'dental', 'nails', 'ears', 'full_service')),
  date date not null default current_date,
  next_due_date date,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 10. Exercise Records Table
create table if not exists public.exercise_records (
  id uuid default gen_random_uuid() primary key,
  pet_id uuid references public.pets on delete cascade not null,
  user_id uuid references auth.users on delete cascade not null,
  activity_type text not null check (activity_type in ('walk', 'run', 'playtime', 'training', 'swimming', 'agility', 'other')),
  duration integer not null, -- in minutes
  distance numeric(4,2), -- in km
  date date not null default current_date,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 11. Weight Records Table
create table if not exists public.weight_records (
  id uuid default gen_random_uuid() primary key,
  pet_id uuid references public.pets on delete cascade not null,
  user_id uuid references auth.users on delete cascade not null,
  weight numeric(5,2) not null, -- in kg
  recorded_at date not null default current_date,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 12. Appointments Table
create table if not exists public.appointments (
  id uuid default gen_random_uuid() primary key,
  pet_id uuid references public.pets on delete cascade not null,
  user_id uuid references auth.users on delete cascade not null,
  veterinarian text,
  clinic text not null,
  appointment_date date not null,
  appointment_time time not null,
  reason text not null,
  notes text,
  status text default 'upcoming' check (status in ('upcoming', 'completed', 'cancelled')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 13. Reminders Table
create table if not exists public.reminders (
  id uuid default gen_random_uuid() primary key,
  pet_id uuid references public.pets on delete cascade not null,
  user_id uuid references auth.users on delete cascade not null,
  reminder_type text not null check (reminder_type in ('feeding', 'medicine', 'vaccination', 'grooming', 'exercise', 'vet', 'weight', 'custom')),
  title text not null,
  description text,
  reminder_time timestamp with time zone not null,
  recurrence text default 'daily' check (recurrence in ('once', 'daily', 'weekly', 'monthly')),
  completed boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 14. Emergency Contacts Table
create table if not exists public.emergency_contacts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  name text not null,
  phone text not null,
  relationship text,
  is_primary boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ==============================================================================
-- INDEXES FOR MAXIMUM QUERY PERFORMANCE
-- ==============================================================================
create index if not exists idx_pets_user_id on public.pets(user_id);
create index if not exists idx_health_records_pet_id on public.health_records(pet_id);
create index if not exists idx_vaccinations_pet_id on public.vaccinations(pet_id);
create index if not exists idx_medications_pet_id on public.medications(pet_id);
create index if not exists idx_feeding_schedules_pet_id on public.feeding_schedules(pet_id);
create index if not exists idx_feeding_logs_pet_id on public.feeding_logs(pet_id);
create index if not exists idx_grooming_records_pet_id on public.grooming_records(pet_id);
create index if not exists idx_exercise_records_pet_id on public.exercise_records(pet_id);
create index if not exists idx_weight_records_pet_id on public.weight_records(pet_id);
create index if not exists idx_appointments_pet_id on public.appointments(pet_id);
create index if not exists idx_reminders_user_id on public.reminders(user_id);
create index if not exists idx_reminders_pet_id on public.reminders(pet_id);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- Strict user boundary isolation: users can ONLY access their own records
-- ==============================================================================

alter table public.profiles enable row level security;
alter table public.pets enable row level security;
alter table public.health_records enable row level security;
alter table public.vaccinations enable row level security;
alter table public.medications enable row level security;
alter table public.feeding_schedules enable row level security;
alter table public.feeding_logs enable row level security;
alter table public.grooming_records enable row level security;
alter table public.exercise_records enable row level security;
alter table public.weight_records enable row level security;
alter table public.appointments enable row level security;
alter table public.reminders enable row level security;
alter table public.emergency_contacts enable row level security;

-- Profiles policies
create policy "Users can view own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);

-- Macro for user_id check tables
create policy "Users can view own pets" on public.pets for select using (auth.uid() = user_id);
create policy "Users can insert own pets" on public.pets for insert with check (auth.uid() = user_id);
create policy "Users can update own pets" on public.pets for update using (auth.uid() = user_id);
create policy "Users can delete own pets" on public.pets for delete using (auth.uid() = user_id);

create policy "Users can view own health_records" on public.health_records for select using (auth.uid() = user_id);
create policy "Users can insert own health_records" on public.health_records for insert with check (auth.uid() = user_id);
create policy "Users can update own health_records" on public.health_records for update using (auth.uid() = user_id);
create policy "Users can delete own health_records" on public.health_records for delete using (auth.uid() = user_id);

create policy "Users can view own vaccinations" on public.vaccinations for select using (auth.uid() = user_id);
create policy "Users can insert own vaccinations" on public.vaccinations for insert with check (auth.uid() = user_id);
create policy "Users can update own vaccinations" on public.vaccinations for update using (auth.uid() = user_id);
create policy "Users can delete own vaccinations" on public.vaccinations for delete using (auth.uid() = user_id);

create policy "Users can view own medications" on public.medications for select using (auth.uid() = user_id);
create policy "Users can insert own medications" on public.medications for insert with check (auth.uid() = user_id);
create policy "Users can update own medications" on public.medications for update using (auth.uid() = user_id);
create policy "Users can delete own medications" on public.medications for delete using (auth.uid() = user_id);

create policy "Users can view own feeding_schedules" on public.feeding_schedules for select using (auth.uid() = user_id);
create policy "Users can insert own feeding_schedules" on public.feeding_schedules for insert with check (auth.uid() = user_id);
create policy "Users can update own feeding_schedules" on public.feeding_schedules for update using (auth.uid() = user_id);
create policy "Users can delete own feeding_schedules" on public.feeding_schedules for delete using (auth.uid() = user_id);

create policy "Users can view own feeding_logs" on public.feeding_logs for select using (auth.uid() = user_id);
create policy "Users can insert own feeding_logs" on public.feeding_logs for insert with check (auth.uid() = user_id);
create policy "Users can update own feeding_logs" on public.feeding_logs for update using (auth.uid() = user_id);
create policy "Users can delete own feeding_logs" on public.feeding_logs for delete using (auth.uid() = user_id);

create policy "Users can view own grooming_records" on public.grooming_records for select using (auth.uid() = user_id);
create policy "Users can insert own grooming_records" on public.grooming_records for insert with check (auth.uid() = user_id);
create policy "Users can update own grooming_records" on public.grooming_records for update using (auth.uid() = user_id);
create policy "Users can delete own grooming_records" on public.grooming_records for delete using (auth.uid() = user_id);

create policy "Users can view own exercise_records" on public.exercise_records for select using (auth.uid() = user_id);
create policy "Users can insert own exercise_records" on public.exercise_records for insert with check (auth.uid() = user_id);
create policy "Users can update own exercise_records" on public.exercise_records for update using (auth.uid() = user_id);
create policy "Users can delete own exercise_records" on public.exercise_records for delete using (auth.uid() = user_id);

create policy "Users can view own weight_records" on public.weight_records for select using (auth.uid() = user_id);
create policy "Users can insert own weight_records" on public.weight_records for insert with check (auth.uid() = user_id);
create policy "Users can update own weight_records" on public.weight_records for update using (auth.uid() = user_id);
create policy "Users can delete own weight_records" on public.weight_records for delete using (auth.uid() = user_id);

create policy "Users can view own appointments" on public.appointments for select using (auth.uid() = user_id);
create policy "Users can insert own appointments" on public.appointments for insert with check (auth.uid() = user_id);
create policy "Users can update own appointments" on public.appointments for update using (auth.uid() = user_id);
create policy "Users can delete own appointments" on public.appointments for delete using (auth.uid() = user_id);

create policy "Users can view own reminders" on public.reminders for select using (auth.uid() = user_id);
create policy "Users can insert own reminders" on public.reminders for insert with check (auth.uid() = user_id);
create policy "Users can update own reminders" on public.reminders for update using (auth.uid() = user_id);
create policy "Users can delete own reminders" on public.reminders for delete using (auth.uid() = user_id);

create policy "Users can view own emergency_contacts" on public.emergency_contacts for select using (auth.uid() = user_id);
create policy "Users can insert own emergency_contacts" on public.emergency_contacts for insert with check (auth.uid() = user_id);
create policy "Users can update own emergency_contacts" on public.emergency_contacts for update using (auth.uid() = user_id);
create policy "Users can delete own emergency_contacts" on public.emergency_contacts for delete using (auth.uid() = user_id);

-- ==============================================================================
-- AUTOMATIC PROFILE CREATION TRIGGER
-- ==============================================================================
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, email, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', 'Pet Parent'),
    new.email,
    coalesce(new.raw_user_meta_data->>'avatar_url', '')
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ==============================================================================
-- SUPABASE STORAGE BUCKETS (pet-photos and pet-documents)
-- ==============================================================================
insert into storage.buckets (id, name, public)
values ('pet-photos', 'pet-photos', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('pet-documents', 'pet-documents', false)
on conflict (id) do nothing;

-- Storage policies:
create policy "Public can view pet photos"
  on storage.objects for select
  using (bucket_id = 'pet-photos');

create policy "Authenticated users can upload pet photos"
  on storage.objects for insert
  with check (bucket_id = 'pet-photos' and auth.role() = 'authenticated');

create policy "Users can view their own pet documents"
  on storage.objects for select
  using (bucket_id = 'pet-documents' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "Users can upload their own pet documents"
  on storage.objects for insert
  with check (bucket_id = 'pet-documents' and auth.uid()::text = (storage.foldername(name))[1]);

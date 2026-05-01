-- Bewerbungen Tabelle
create table public.applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references public.job_listings(id) on delete set null,
  job_title text not null,
  full_name text not null,
  email text not null,
  phone text,
  message text,
  cv_path text not null,
  created_at timestamptz not null default now()
);

alter table public.applications enable row level security;

-- Jeder darf bewerben (insert)
create policy "Anyone can submit application"
on public.applications for insert
to anon, authenticated
with check (true);

-- Nur Admins lesen (assumes has_role + app_role exists)
create policy "Admins can view applications"
on public.applications for select
to authenticated
using (public.has_role(auth.uid(), 'admin'));

create policy "Admins can delete applications"
on public.applications for delete
to authenticated
using (public.has_role(auth.uid(), 'admin'));

-- Storage Bucket für Lebensläufe (privat)
insert into storage.buckets (id, name, public)
values ('applications', 'applications', false);

-- Anon/auth darf hochladen
create policy "Anyone can upload CV"
on storage.objects for insert
to anon, authenticated
with check (bucket_id = 'applications');

-- Admins können Dateien lesen
create policy "Admins can read application files"
on storage.objects for select
to authenticated
using (bucket_id = 'applications' and public.has_role(auth.uid(), 'admin'));

create policy "Admins can delete application files"
on storage.objects for delete
to authenticated
using (bucket_id = 'applications' and public.has_role(auth.uid(), 'admin'));

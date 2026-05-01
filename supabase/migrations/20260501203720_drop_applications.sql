-- Bewerbungen werden jetzt direkt per Resend (PHP auf Hostinger) verschickt.
-- Tabelle und Storage-Bucket werden entfernt.

drop policy if exists "Anyone can submit application" on public.applications;
drop policy if exists "Admins can view applications" on public.applications;
drop policy if exists "Admins can delete applications" on public.applications;
drop table if exists public.applications;

drop policy if exists "Anyone can upload CV" on storage.objects;
drop policy if exists "Admins can read application files" on storage.objects;
drop policy if exists "Admins can delete application files" on storage.objects;

delete from storage.objects where bucket_id = 'applications';
delete from storage.buckets where id = 'applications';

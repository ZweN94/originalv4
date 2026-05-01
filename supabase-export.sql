-- =====================================================
-- JAHN ENERGIE - SUPABASE DATABASE EXPORT
-- Exportiert am: 2026-01-14
-- =====================================================

-- =====================================================
-- TEIL 1: ENUM TYPEN
-- =====================================================

CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');

-- =====================================================
-- TEIL 2: TABELLEN
-- =====================================================

-- Job Listings Tabelle
CREATE TABLE public.job_listings (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    location TEXT NOT NULL,
    employment_type TEXT NOT NULL DEFAULT 'Vollzeit'::text,
    description TEXT NOT NULL,
    requirements TEXT[] DEFAULT '{}'::text[],
    benefits TEXT[] DEFAULT '{}'::text[],
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Contact Submissions Tabelle
CREATE TABLE public.contact_submissions (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    company TEXT,
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Site Content Tabelle
CREATE TABLE public.site_content (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    section_key TEXT NOT NULL,
    section_name TEXT NOT NULL,
    content JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- User Roles Tabelle
CREATE TABLE public.user_roles (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL,
    role public.app_role NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    UNIQUE (user_id, role)
);

-- =====================================================
-- TEIL 3: FUNKTIONEN
-- =====================================================

-- Funktion zum Überprüfen von Benutzerrollen
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- Funktion zum Aktualisieren des updated_at Timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql
SET search_path TO 'public'
AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$;

-- =====================================================
-- TEIL 4: TRIGGER
-- =====================================================

-- Trigger für job_listings updated_at
CREATE TRIGGER update_job_listings_updated_at
    BEFORE UPDATE ON public.job_listings
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

-- Trigger für site_content updated_at
CREATE TRIGGER update_site_content_updated_at
    BEFORE UPDATE ON public.site_content
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

-- =====================================================
-- TEIL 5: ROW LEVEL SECURITY (RLS)
-- =====================================================

-- RLS aktivieren
ALTER TABLE public.job_listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Job Listings Policies
CREATE POLICY "Anyone can view active job listings" 
ON public.job_listings 
FOR SELECT 
USING (is_active = true);

CREATE POLICY "Admins can view all job listings" 
ON public.job_listings 
FOR SELECT 
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can insert job listings" 
ON public.job_listings 
FOR INSERT 
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update job listings" 
ON public.job_listings 
FOR UPDATE 
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete job listings" 
ON public.job_listings 
FOR DELETE 
USING (has_role(auth.uid(), 'admin'::app_role));

-- Contact Submissions Policies
CREATE POLICY "Anyone can submit contact form" 
ON public.contact_submissions 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Admins can view contact submissions" 
ON public.contact_submissions 
FOR SELECT 
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete contact submissions" 
ON public.contact_submissions 
FOR DELETE 
USING (has_role(auth.uid(), 'admin'::app_role));

-- Site Content Policies
CREATE POLICY "Anyone can view site content for display" 
ON public.site_content 
FOR SELECT 
USING (true);

CREATE POLICY "Admins can view all site content" 
ON public.site_content 
FOR SELECT 
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can insert site content" 
ON public.site_content 
FOR INSERT 
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update site content" 
ON public.site_content 
FOR UPDATE 
USING (has_role(auth.uid(), 'admin'::app_role));

-- User Roles Policies
CREATE POLICY "Users can view own roles" 
ON public.user_roles 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all roles" 
ON public.user_roles 
FOR ALL 
USING (has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- =====================================================
-- TEIL 6: DATEN
-- =====================================================

-- Job Listings Daten
INSERT INTO public.job_listings (id, title, location, employment_type, description, requirements, benefits, is_active, created_at, updated_at) VALUES
(
    'c7f3f410-ccb0-4e62-992e-3c0bd9998bf6',
    'Projektingenieur Elektrotechnik (m/w/d)',
    'Lüdinghausen / Remote',
    'Vollzeit',
    'Als Projektingenieur Elektrotechnik unterstützen Sie unser Team bei der Planung und Umsetzung von Projekten im Bereich erneuerbare Energien. Sie arbeiten an spannenden Projekten der Energiewende – von Windparks über Solaranlagen bis hin zu Großbatteriespeichern.

Ihre Aufgaben umfassen die technische Planung, Koordination mit Partnern und Behörden sowie die Überwachung der Projektfortschritte.',
    ARRAY['Abgeschlossenes Studium der Elektrotechnik oder vergleichbare Qualifikation', 'Mindestens 2 Jahre Berufserfahrung im Bereich Energietechnik', 'Kenntnisse in CAD-Software und MS Office', 'Selbstständige und strukturierte Arbeitsweise', 'Führerschein Klasse B'],
    ARRAY['Flexible Arbeitszeiten und Home-Office Möglichkeit', 'Spannende Projekte in der Energiewende', 'Weiterbildungsmöglichkeiten', 'Flache Hierarchien und kurze Entscheidungswege', 'Attraktive Vergütung'],
    true,
    '2026-01-14 09:06:12.918033+00',
    '2026-01-14 09:06:12.918033+00'
),
(
    '59410146-0118-404c-82b9-3dc569dcd392',
    'Test',
    'Remote',
    'Vollzeit Teilzeit',
    'Test123',
    ARRAY['Nix'],
    ARRAY['obstkorb'],
    true,
    '2026-01-14 09:12:12.501188+00',
    '2026-01-14 09:12:12.501188+00'
);

-- Site Content Daten
INSERT INTO public.site_content (id, section_key, section_name, content, created_at, updated_at) VALUES
(
    '9a53177a-c412-42a6-aa44-624a7400d7ac',
    'hero',
    'Hero-Sektion',
    '{"ctaSecondaryText": "Mehr erfahren", "ctaText": "Projekt anfragen", "subtitle": "Wir planen und realisieren nachhaltige Energieprojekte – von der ersten Idee bis zur fertigen Anlage.", "title": "Energie-Infrastruktur der Zukunft"}',
    '2026-01-14 16:22:52.99382+00',
    '2026-01-14 16:22:52.99382+00'
),
(
    'f22a6341-1e84-41e4-8352-1bf6457a6155',
    'about',
    'Über Uns Sektion',
    '{"description": "Mit jahrelanger Erfahrung in der Energiebranche entwickeln wir innovative Lösungen für die Herausforderungen von morgen. Unser Team aus Experten begleitet Sie von der Planung bis zur Umsetzung.", "founderName": "Thomas Jahn", "founderQuote": "Unser Ziel ist es, die Energiewende aktiv mitzugestalten und nachhaltige Lösungen zu entwickeln, die Generationen überdauern.", "founderTitle": "Gründer & Geschäftsführer", "subtitle": "Ihr Partner für nachhaltige Energielösungen", "title": "Über Jahn Energie"}',
    '2026-01-14 16:22:52.99382+00',
    '2026-01-14 16:22:52.99382+00'
),
(
    '91720364-5e63-4648-8608-1b91d351c82f',
    'faq',
    'FAQ Bereich',
    '{"items": [{"answer": "Wir realisieren Projekte in den Bereichen Energieproduktion, -speicherung und -verteilung.", "question": "Welche Projekte realisieren Sie?"}, {"answer": "Die Dauer variiert je nach Projektgröße zwischen 6 Monaten und mehreren Jahren.", "question": "Wie lange dauert ein typisches Projekt?"}, {"answer": "Wir sind primär in Deutschland und der DACH-Region tätig.", "question": "In welchen Regionen sind Sie tätig?"}], "subtitle": "Antworten auf Ihre wichtigsten Fragen", "title": "Häufig gestellte Fragen"}',
    '2026-01-14 16:22:52.99382+00',
    '2026-01-14 16:22:52.99382+00'
),
(
    '110dedc6-74c7-4522-bc43-a3e8dc736248',
    'contact',
    'Kontakt-Sektion',
    '{"address": "Musterstraße 1, 12345 Musterstadt", "description": "Haben Sie Fragen zu unseren Leistungen oder möchten Sie ein Projekt besprechen? Kontaktieren Sie uns – wir melden uns zeitnah bei Ihnen.", "email": "info@jahn-energie.de", "phone": "+49 123 456789", "subtitle": "Wir freuen uns auf Ihre Anfrage", "title": "Kontaktieren Sie uns"}',
    '2026-01-14 16:22:52.99382+00',
    '2026-01-14 16:22:52.99382+00'
);

-- User Roles Daten
-- HINWEIS: Du musst die user_id nach der User-Erstellung im neuen Supabase anpassen!
-- Aktuelle Admin user_id: c734c860-b1c7-44d2-9546-f9a20bc12bb1
INSERT INTO public.user_roles (id, user_id, role, created_at) VALUES
(
    '05d765a1-698d-4ee4-b76d-dbd397c2d49c',
    'c734c860-b1c7-44d2-9546-f9a20bc12bb1', -- Diese ID musst du durch die neue user_id ersetzen!
    'admin',
    '2026-01-14 09:09:55.45434+00'
);

-- =====================================================
-- ANLEITUNG ZUM IMPORT
-- =====================================================
-- 1. Erstelle ein neues Supabase-Projekt
-- 2. Gehe zum SQL Editor im Supabase Dashboard
-- 3. Führe dieses Script aus
-- 4. Erstelle einen neuen Admin-User über Auth
-- 5. Aktualisiere die user_id in der user_roles Tabelle:
--    UPDATE public.user_roles SET user_id = 'NEUE-USER-ID' WHERE role = 'admin';
-- =====================================================

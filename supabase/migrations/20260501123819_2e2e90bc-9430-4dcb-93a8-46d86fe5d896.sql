-- View, die User-Rollen mit E-Mail-Adressen verknüpft
-- Nur Admins dürfen lesen (über SECURITY INVOKER + restriktive Funktion)

CREATE OR REPLACE VIEW public.user_roles_with_email
WITH (security_invoker = on) AS
SELECT
  ur.id,
  ur.user_id,
  ur.role,
  u.email,
  ur.created_at
FROM public.user_roles ur
JOIN auth.users u ON u.id = ur.user_id;

-- Zugriff: Nur Admins (RLS auf user_roles greift bereits über security_invoker)
-- Zusätzlich Grant für authenticated, damit die View benutzt werden kann
GRANT SELECT ON public.user_roles_with_email TO authenticated;
-- Fix is_admin function to set search_path for security
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $function$
begin
  return exists (
    select 1
    from public.user_roles
    where user_id = auth.uid()
    and role = 'admin'
  );
end;
$function$;
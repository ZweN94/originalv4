-- Drop existing restrictive SELECT policy
DROP POLICY IF EXISTS "Admins can view contact submissions" ON public.contact_submissions;

-- Create a proper PERMISSIVE policy that only allows admins to read
CREATE POLICY "Admins can view contact submissions"
ON public.contact_submissions
FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- 1. Move has_role to private schema so it's not exposed via API
CREATE SCHEMA IF NOT EXISTS private;
REVOKE ALL ON SCHEMA private FROM PUBLIC, anon, authenticated;
GRANT USAGE ON SCHEMA private TO authenticated, service_role;

CREATE OR REPLACE FUNCTION private.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

REVOKE ALL ON FUNCTION private.has_role(uuid, public.app_role) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION private.has_role(uuid, public.app_role) TO authenticated, service_role;

-- Recreate policies referencing public.has_role to use private.has_role
DROP POLICY IF EXISTS profiles_admin_all ON public.profiles;
CREATE POLICY profiles_admin_all ON public.profiles FOR ALL TO authenticated
  USING (private.has_role(auth.uid(), 'admin')) WITH CHECK (private.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS user_roles_admin_all ON public.user_roles;
CREATE POLICY user_roles_admin_all ON public.user_roles FOR ALL TO authenticated
  USING (private.has_role(auth.uid(), 'admin')) WITH CHECK (private.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS cases_admin_all ON public.cases;
CREATE POLICY cases_admin_all ON public.cases FOR ALL TO authenticated
  USING (private.has_role(auth.uid(), 'admin')) WITH CHECK (private.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS case_events_admin_all ON public.case_events;
CREATE POLICY case_events_admin_all ON public.case_events FOR ALL TO authenticated
  USING (private.has_role(auth.uid(), 'admin')) WITH CHECK (private.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS documents_admin_all ON public.documents;
CREATE POLICY documents_admin_all ON public.documents FOR ALL TO authenticated
  USING (private.has_role(auth.uid(), 'admin')) WITH CHECK (private.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS messages_admin_all ON public.messages;
CREATE POLICY messages_admin_all ON public.messages FOR ALL TO authenticated
  USING (private.has_role(auth.uid(), 'admin')) WITH CHECK (private.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS intake_admin_all ON public.intake_submissions;
CREATE POLICY intake_admin_all ON public.intake_submissions FOR ALL TO authenticated
  USING (private.has_role(auth.uid(), 'admin')) WITH CHECK (private.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS case_docs_admin_all ON storage.objects;
CREATE POLICY case_docs_admin_all ON storage.objects FOR ALL TO authenticated
  USING (bucket_id = 'case-documents' AND private.has_role(auth.uid(), 'admin'))
  WITH CHECK (bucket_id = 'case-documents' AND private.has_role(auth.uid(), 'admin'));

-- Drop the now-unused public.has_role to remove it from the exposed API surface
DROP FUNCTION IF EXISTS public.has_role(uuid, public.app_role);

-- 2. Scope documents delete to case ownership
DROP POLICY IF EXISTS documents_client_delete_own ON public.documents;
CREATE POLICY documents_client_delete_own ON public.documents FOR DELETE TO authenticated
  USING (
    uploader_id = auth.uid()
    AND EXISTS (
      SELECT 1 FROM public.cases c
      WHERE c.id = documents.case_id AND c.client_id = auth.uid()
    )
  );

-- 3. Scope storage delete to case ownership
DROP POLICY IF EXISTS case_docs_client_delete ON storage.objects;
CREATE POLICY case_docs_client_delete ON storage.objects FOR DELETE TO authenticated
  USING (
    bucket_id = 'case-documents'
    AND owner = auth.uid()
    AND EXISTS (
      SELECT 1 FROM public.cases c
      WHERE c.id::text = (storage.foldername(name))[1]
        AND c.client_id = auth.uid()
    )
  );

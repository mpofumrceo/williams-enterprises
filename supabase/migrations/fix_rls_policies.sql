-- Williams Enterprises — RLS Policies Patch Migration
-- Run this in your Supabase SQL Editor if encountering "new row violates row-level security policy" errors.

-- 1) Newsletter re-subscription policy
DROP POLICY IF EXISTS "Anyone can update subscription" ON public.newsletter_subscribers;
CREATE POLICY "Anyone can update subscription" ON public.newsletter_subscribers
  FOR UPDATE USING (true) WITH CHECK (true);

-- 2) Activity logs insertion policy (allow background activity logging)
DROP POLICY IF EXISTS "Staff insert activity logs" ON public.activity_logs;
DROP POLICY IF EXISTS "Anyone insert activity logs" ON public.activity_logs;
CREATE POLICY "Anyone insert activity logs" ON public.activity_logs
  FOR INSERT WITH CHECK (true);

-- 3) Public storage upload policy for review submissions
DROP POLICY IF EXISTS "Staff upload public media" ON storage.objects;
CREATE POLICY "Staff upload public media" ON storage.objects FOR INSERT
  WITH CHECK (bucket_id IN ('founders', 'services', 'projects', 'gallery', 'news') AND public.is_staff());

DROP POLICY IF EXISTS "Anyone upload review images" ON storage.objects;
CREATE POLICY "Anyone upload review images" ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'reviews');

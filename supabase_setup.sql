-- ==============================================================================
-- TRAVEL & TRADE - SUPABASE DATABASE & STORAGE SETUP (100% FREE)
-- ==============================================================================
-- Run this script in your Supabase Project:
-- 1. Go to your Supabase Dashboard: https://supabase.com/dashboard
-- 2. Open your project -> Click on "SQL Editor" in the left sidebar
-- 3. Click "New Query" -> Paste this entire file -> Click "Run" (green button)
-- ==============================================================================

-- 1. CREATE BLOGS TABLE
CREATE TABLE IF NOT EXISTS public.blogs (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    date TEXT,
    read_time TEXT DEFAULT '5 min read',
    img TEXT,
    "desc" TEXT,
    content TEXT,
    author TEXT DEFAULT 'Athish Ravikanth',
    language TEXT DEFAULT 'English',
    category TEXT DEFAULT 'International Trade',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Index for fast slug lookup and language filtering
CREATE INDEX IF NOT EXISTS idx_blogs_slug ON public.blogs(slug);
CREATE INDEX IF NOT EXISTS idx_blogs_language ON public.blogs(language);
CREATE INDEX IF NOT EXISTS idx_blogs_created_at ON public.blogs(created_at DESC);

-- 2. ADMIN ALLOW-LIST
-- Only users listed here (by their Supabase Auth email) can write blogs or images.
-- Create the admin user first: Dashboard -> Authentication -> Users -> "Add user".
-- Then add their email below (or insert it later in the Table Editor).
CREATE TABLE IF NOT EXISTS public.admin_users (
    email TEXT PRIMARY KEY
);
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
-- No policies on admin_users: nobody can read or edit it through the public API.

-- INSERT INTO public.admin_users (email) VALUES ('you@example.com') ON CONFLICT DO NOTHING;

-- Checks whether the logged-in user is an admin (SECURITY DEFINER so it can read admin_users).
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT EXISTS (
        SELECT 1 FROM public.admin_users
        WHERE lower(email) = lower(auth.jwt() ->> 'email')
    );
$$;
REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated;

-- 3. ENABLE ROW LEVEL SECURITY (RLS) ON BLOGS
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;

-- Remove the old open policies (anyone with the anon key could write)
DROP POLICY IF EXISTS "Allow Anon Insert on Blogs" ON public.blogs;
DROP POLICY IF EXISTS "Allow Anon Update on Blogs" ON public.blogs;
DROP POLICY IF EXISTS "Allow Anon Delete on Blogs" ON public.blogs;

-- Allow EVERYONE in the world to view published blogs
DROP POLICY IF EXISTS "Allow Public Read on Blogs" ON public.blogs;
CREATE POLICY "Allow Public Read on Blogs"
    ON public.blogs
    FOR SELECT
    USING (true);

-- Only logged-in admins can insert, update or delete blogs
DROP POLICY IF EXISTS "Admin Insert on Blogs" ON public.blogs;
CREATE POLICY "Admin Insert on Blogs"
    ON public.blogs
    FOR INSERT
    TO authenticated
    WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin Update on Blogs" ON public.blogs;
CREATE POLICY "Admin Update on Blogs"
    ON public.blogs
    FOR UPDATE
    TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin Delete on Blogs" ON public.blogs;
CREATE POLICY "Admin Delete on Blogs"
    ON public.blogs
    FOR DELETE
    TO authenticated
    USING (public.is_admin());

-- 4. CREATE STORAGE BUCKET FOR BLOG IMAGES (1GB FREE)
INSERT INTO storage.buckets (id, name, public)
VALUES ('blog-images', 'blog-images', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Remove the old open upload/update/delete policies
DROP POLICY IF EXISTS "Public Upload on blog-images" ON storage.objects;
DROP POLICY IF EXISTS "Public Update on blog-images" ON storage.objects;
DROP POLICY IF EXISTS "Public Delete on blog-images" ON storage.objects;

-- Allow public access to view images
DROP POLICY IF EXISTS "Public Read on blog-images" ON storage.objects;
CREATE POLICY "Public Read on blog-images"
    ON storage.objects FOR SELECT
    USING (bucket_id = 'blog-images');

-- Only admins can upload, overwrite or delete images
DROP POLICY IF EXISTS "Admin Upload on blog-images" ON storage.objects;
CREATE POLICY "Admin Upload on blog-images"
    ON storage.objects FOR INSERT
    TO authenticated
    WITH CHECK (bucket_id = 'blog-images' AND public.is_admin());

DROP POLICY IF EXISTS "Admin Update on blog-images" ON storage.objects;
CREATE POLICY "Admin Update on blog-images"
    ON storage.objects FOR UPDATE
    TO authenticated
    USING (bucket_id = 'blog-images' AND public.is_admin());

DROP POLICY IF EXISTS "Admin Delete on blog-images" ON storage.objects;
CREATE POLICY "Admin Delete on blog-images"
    ON storage.objects FOR DELETE
    TO authenticated
    USING (bucket_id = 'blog-images' AND public.is_admin());

-- 5. VERIFY TABLE CREATION
SELECT 'Blogs table and storage bucket created successfully!' as status;

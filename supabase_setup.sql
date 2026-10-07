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

-- 2. ENABLE ROW LEVEL SECURITY (RLS)
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;

-- Allow EVERYONE in the world to view published blogs
DROP POLICY IF EXISTS "Allow Public Read on Blogs" ON public.blogs;
CREATE POLICY "Allow Public Read on Blogs"
    ON public.blogs
    FOR SELECT
    USING (true);

-- Allow Admin (using your Supabase Anon API key) to insert new blogs
DROP POLICY IF EXISTS "Allow Anon Insert on Blogs" ON public.blogs;
CREATE POLICY "Allow Anon Insert on Blogs"
    ON public.blogs
    FOR INSERT
    WITH CHECK (true);

-- Allow Admin to update existing blogs
DROP POLICY IF EXISTS "Allow Anon Update on Blogs" ON public.blogs;
CREATE POLICY "Allow Anon Update on Blogs"
    ON public.blogs
    FOR UPDATE
    USING (true);

-- Allow Admin to delete blogs
DROP POLICY IF EXISTS "Allow Anon Delete on Blogs" ON public.blogs;
CREATE POLICY "Allow Anon Delete on Blogs"
    ON public.blogs
    FOR DELETE
    USING (true);

-- 3. CREATE STORAGE BUCKET FOR BLOG IMAGES (1GB FREE)
INSERT INTO storage.buckets (id, name, public)
VALUES ('blog-images', 'blog-images', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Allow public access to view images
DROP POLICY IF EXISTS "Public Read on blog-images" ON storage.objects;
CREATE POLICY "Public Read on blog-images"
    ON storage.objects FOR SELECT
    USING (bucket_id = 'blog-images');

-- Allow image upload from admin dashboard
DROP POLICY IF EXISTS "Public Upload on blog-images" ON storage.objects;
CREATE POLICY "Public Upload on blog-images"
    ON storage.objects FOR INSERT
    WITH CHECK (bucket_id = 'blog-images');

-- Allow image update/overwrite
DROP POLICY IF EXISTS "Public Update on blog-images" ON storage.objects;
CREATE POLICY "Public Update on blog-images"
    ON storage.objects FOR UPDATE
    USING (bucket_id = 'blog-images');

-- Allow image deletion
DROP POLICY IF EXISTS "Public Delete on blog-images" ON storage.objects;
CREATE POLICY "Public Delete on blog-images"
    ON storage.objects FOR DELETE
    USING (bucket_id = 'blog-images');

-- 4. VERIFY TABLE CREATION
SELECT 'Blogs table and storage bucket created successfully!' as status;

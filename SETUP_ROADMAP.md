# 🚀 Travel & Trade - Zero-Cost Full Stack Setup Roadmap

> **Total Cost: ₹0 / Month (100% Lifetime Free Tier)**  
> **Backend Server Needed:** None (Direct Supabase Cloud SDK)  
> **Hosting Required:** Your existing Web Hosting (Hostinger, cPanel, Vercel, Netlify, etc.)

---

## 📌 Architecture Overview

```
┌────────────────────────────────────────────────────────┐
│             Your Existing Web Hosting                  │
│       (Hostinger / cPanel / Shared Hosting)            │
│                                                        │
│   Frontend (React + Vite + Tailwind CSS + Lucide)      │
│   - Visitor Website (8 Sections + Multi-Language Blogs) │
│   - Admin Dashboard (/admin - Protected with Login)    │
└───────────────▲────────────────────────▲───────────────┘
                │                        │
       1. Read Blogs (Public)    2. Admin CRUD & Uploads
                │                        │
┌───────────────▼────────────────────────▼───────────────┐
│              Supabase Cloud (100% Free)                │
│                                                        │
│   ├── PostgreSQL Database (500 MB Free)                │
│   │     └── `blogs` table (Articles, Slugs, Excerpts)  │
│   │                                                    │
│   └── Cloud Storage CDN (1 GB Free)                    │
│         └── `blog-images` bucket (Public Media CDN)    │
└────────────────────────────────────────────────────────┘
```

---

## 📋 What is Needed (Prerequisites)

| Item | What is Needed | Cost |
| :--- | :--- | :--- |
| **Node.js** | Node.js v18 or newer installed on your computer | ₹0 |
| **Supabase Account** | Free account at [supabase.com](https://supabase.com) (No credit card) | ₹0 |
| **Web Hosting** | Any hosting you already own (Hostinger, cPanel, or Vercel/Netlify) | ₹0 (Existing) |
| **SQL Script** | Pre-built [`supabase_setup.sql`](./supabase_setup.sql) included in this repo | ₹0 |
| **Initial Data** | 87 pre-scraped multi-language articles ready in [`frontend/src/data/all_blogs.json`](./frontend/src/data/all_blogs.json) | Included |

---

## 🗺️ Step-by-Step Setup Roadmap

### 📍 Phase 1: Local Development & Verification
1. Open terminal in the project directory:
   ```bash
   cd c:\Project\Travel-Trade\frontend
   ```
2. Install dependencies (already prepared):
   ```bash
   npm install
   ```
3. Start local development server:
   ```bash
   npm run dev
   ```
4. Open your browser at `http://localhost:5173`.
5. The Admin Panel (`http://localhost:5173/admin`) needs Supabase first. Finish Phases 2 and 3, then log in with your Supabase admin email and password.

---

### 📍 Phase 2: Create Free Supabase Cloud Database (2 Minutes)

1. Go to **[https://supabase.com](https://supabase.com)** and click **Start your project**.
2. Sign in with GitHub or your Email (**Credit card NOT required**).
3. Click **New Project**:
   - **Organization:** Default
   - **Name:** `Travel-Trade`
   - **Database Password:** Enter a strong password (save it in a safe place).
   - **Region:** Choose `South Asia (Mumbai)` or `Southeast Asia (Singapore)`.
   - **Pricing Plan:** `Free Plan ($0/month)`
   - Click **Create new project** (takes ~60 seconds to provision).
4. Run the Database Schema:
   - In your Supabase project dashboard, click **SQL Editor** (icon on left menu).
   - Click **New Query**.
   - Open [`supabase_setup.sql`](./supabase_setup.sql) from this project folder, copy all code, and paste it into the Supabase SQL editor.
   - Click the green **Run** button.
   - You will see: *"Blogs table and storage bucket created successfully!"*.
5. Create the admin login:
   - Go to **Authentication** ➔ **Users** ➔ **Add user** ➔ **Create new user**. Enter your email and a strong password, and tick **Auto Confirm User**.
   - In **SQL Editor**, run (with your email):
     ```sql
     INSERT INTO public.admin_users (email) VALUES ('you@example.com');
     ```
   - Only emails in `admin_users` can add, edit or delete blogs and images. Everyone else can only read.
   - Recommended: **Authentication** ➔ **Sign In / Providers** ➔ turn off **Allow new users to sign up**.

---

### 📍 Phase 3: Connect Website to Supabase (Zero Code Needed)

1. In Supabase Dashboard, go to **Project Settings** (gear icon at bottom left) ➔ **API**.
2. Copy these two values:
   - **Project URL** (looks like `https://abcdefghijkl.supabase.co`)
   - **Project API keys (anon / public)** (starts with `eyJhbGciOiJIUzI1...`)
3. Put both values in `frontend/.env` (copy `frontend/.env.example`), then restart `npm run dev`:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```
   Open `http://localhost:5173/admin` and log in with the admin email and password from Phase 2.
4. Test Connection:
   - Click **Test Connection**. A green badge will confirm: *"Connected to Supabase database successfully!"*.
5. Seed All 87 Articles in One Click:
   - Click **Sync All 87 Scraped Blogs to Supabase**.
   - In 5 seconds, all 87 pre-extracted articles in 7 languages (English, Thai, Vietnamese, French, Arabic, etc.) will be uploaded to your cloud database!


---

### 📍 Phase 4: Admin Daily Workflow (Adding & Managing Blogs)

Whenever you want to add or manage content:
1. Go to `https://yourdomain.com/admin` and log in.
2. Go to the **Blogs & Articles** tab.
3. Click **+ Add Article**:
   - Enter **Title**, **Summary**, and **Full Article Body**.
   - Select **Language** (English, Thai, French, Arabic, etc.).
   - Click **Upload Image** ➔ Choose image file from your computer. It is automatically uploaded to Supabase Free Storage CDN and given a live public URL!
   - Click **Publish Article**.
4. The blog is immediately saved in the Supabase PostgreSQL cloud database.
5. Visitors across the world will instantly see the new blog without you needing to rebuild or re-upload the site!

---

### 📍 Phase 5: Deploying Frontend to Your Existing Hosting

Because this architecture has no backend server, deployment is simple static file hosting on your existing server:

#### Step 1: Build the production code
Run in terminal:
```bash
cd c:\Project\Travel-Trade\frontend
npm run build
```
This will compile everything into a high-performance **`frontend/dist/`** folder.

#### Step 2: Upload to your Hosting (cPanel / Hostinger)
1. Log in to your hosting control panel (cPanel or Hostinger hPanel).
2. Open **File Manager** ➔ Navigate to **`public_html`**.
3. Upload all files and folders from inside `frontend/dist/` into `public_html`.

#### Step 3: Add Apache SPA Rewrite (`.htaccess`)
To ensure direct page refreshes (like `/services`, `/blog`, `/admin`) work without a 404 error, create a `.htaccess` file inside `public_html`:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

*(If hosting on Vercel or Netlify, no `.htaccess` is needed; the included `vite.config.ts` handles it automatically).*

---

### 📍 Phase 6: Security & Maintenance Best Practices

1. **Admin Password**:
   - Never put passwords in `VITE_*` variables. Everything with `VITE_` is copied into the public JS bundle.
   - To change the admin password, use Supabase ➔ **Authentication** ➔ **Users**.
2. **Download Regular Backups (1-Click)**:
   - In Admin Dashboard, you can click **Export Database Backup** anytime to download a full `.json` copy of all blogs, products, market rates, and inquiries to your computer.
3. **Monitor Supabase Free Tier Usage**:
   - Supabase gives 500 MB database space and 1 GB file storage for free.
   - Text articles take ~2 KB each. You can store **over 100,000 articles** without exceeding 500 MB!
   - Images: 1 GB can easily hold **1,000 to 2,000 optimized web images**.

---

## ❓ Frequently Asked Questions (FAQ)

### Q1: What happens if Supabase is temporarily down or slow?
The application is built with **smart fallback caching**. The last loaded blogs are stored in the browser's local cache. If Supabase cannot be reached, the website continues to render smoothly without showing any error to the visitor.

### Q2: Can visitors see my Supabase database password?
**No.** The `anon` key is designed specifically by Supabase to be public. It only has permissions defined in [`supabase_setup.sql`](./supabase_setup.sql) (Row Level Security). Your database master password remains private and is never used in frontend code.

### Q3: Do I need a credit card when my Supabase project grows?
No, Supabase does not charge automatically unless you manually upgrade to a Pro tier.

---

## 📁 Key File References

- **Database Setup SQL:** [`supabase_setup.sql`](./supabase_setup.sql)
- **Supabase Client SDK:** [`frontend/src/services/supabaseClient.ts`](./frontend/src/services/supabaseClient.ts)
- **Data & Storage Service:** [`frontend/src/services/storageService.ts`](./frontend/src/services/storageService.ts)
- **Admin Dashboard Component:** [`frontend/src/components/AdminDashboard.tsx`](./frontend/src/components/AdminDashboard.tsx)
- **Environment Configuration:** [`frontend/.env`](./frontend/.env)

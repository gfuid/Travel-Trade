import {
  BlogItem,
  ProductItem,
  MarketRate,
  VideoItem,
  ContactInquiry,
  INITIAL_BLOGS,
  INITIAL_PRODUCTS,
  INITIAL_MARKET_RATES,
  INITIAL_VIDEOS
} from '../data/initialData';
import { getSupabase, isSupabaseConfigured } from './supabaseClient';

const STORAGE_KEYS = {
  BLOGS: 'travel_trade_blogs',
  PRODUCTS: 'travel_trade_products',
  MARKET_RATES: 'travel_trade_market_rates',
  VIDEOS: 'travel_trade_videos',
  INQUIRIES: 'travel_trade_inquiries',
  CLOUD_SETTINGS: 'travel_trade_cloud_settings',
  ANNOUNCEMENT: 'travel_trade_announcement'
};

export interface CloudSettings {
  cloudinaryCloudName: string;
  cloudinaryPreset: string;
  supabaseUrl?: string;
  supabaseAnonKey?: string;
}

function toDbBlog(blog: BlogItem): Record<string, any> {
  return {
    id: blog.id,
    name: blog.name,
    slug: blog.slug,
    url: blog.url || `https://travel-trade.co.in/${blog.slug}`,
    route: blog.route || `/blog/${blog.slug}`,
    date: blog.date,
    read_time: blog.readTime,
    img: blog.img,
    desc: blog.desc,
    content: blog.content || '',
    author: blog.author || 'Athish Ravikanth',
    language: blog.language || 'English',
    category: blog.category || 'International Trade'
  };
}

// Newest blog first, by the blog's own date (not the time it was synced)
export function sortBlogsByDate(list: BlogItem[], direction: 'desc' | 'asc' = 'desc'): BlogItem[] {
  const t = (d?: string) => {
    const n = Date.parse(d || '');
    return Number.isNaN(n) ? 0 : n;
  };
  return [...list].sort((a, b) => (direction === 'desc' ? t(b.date) - t(a.date) : t(a.date) - t(b.date)));
}

function fromDbBlog(row: any): BlogItem {
  const slug = row.slug || '';
  return {
    id: row.id || ('blog-' + Math.random().toString(36).substring(2)),
    name: row.name || 'Untitled Article',
    slug: slug,
    url: row.url || (slug ? `https://travel-trade.co.in/${slug}` : ''),
    route: row.route || (slug ? `/blog/${slug}` : ''),
    date: row.date || (row.created_at ? row.created_at.slice(0, 10) : '2025-01-01'),
    readTime: row.read_time || '5 min read',
    img: row.img || '',
    desc: row.desc || '',
    content: row.content || '',
    author: row.author || 'Athish Ravikanth',
    language: row.language || 'English',
    category: row.category || 'International Trade'
  };
}

export const storageService = {
  // --- BLOGS (Synchronous / Instant Cache) ---
  getBlogs(): BlogItem[] {
    return sortBlogsByDate(this.getBlogsUnsorted());
  },

  getBlogsUnsorted(): BlogItem[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.BLOGS);
      if (!data) {
        localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(INITIAL_BLOGS));
        return INITIAL_BLOGS;
      }
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        // Automatically upgrade cache if blogs lack url, have old nav boilerplate, or if new blogs were added
        const hasUrl = parsed.some((p: any) => Boolean(p.url));
        const hasDirtyContent = parsed.some((p: any) => p.content && p.content.includes('BlogEnglish Article'));
        const hasPageAsBlog = parsed.some((p: any) => ['thai-article', 'arabic-article', 'russian-article', 'up-to-date-articles'].includes(p.slug));
        if (!hasUrl || hasDirtyContent || hasPageAsBlog || parsed.length !== INITIAL_BLOGS.length) {
          localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(INITIAL_BLOGS));
          return INITIAL_BLOGS;
        }
        return parsed;
      }
      return INITIAL_BLOGS;
    } catch {
      return INITIAL_BLOGS;
    }
  },

  saveBlogs(blogs: BlogItem[]) {
    localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(blogs));
  },

  // --- BLOGS (Async with Supabase Cloud DB) ---
  async fetchBlogsAsync(): Promise<BlogItem[]> {
    const supabase = getSupabase();
    if (!supabase || !isSupabaseConfigured()) {
      return this.getBlogs();
    }

    try {
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.warn('Supabase fetchBlogs error, falling back to local cache:', error.message);
        return this.getBlogs();
      }

      if (data && data.length > 0) {
        const mapped = sortBlogsByDate(data.map(fromDbBlog));
        this.saveBlogs(mapped);
        return mapped;
      }

      // If Supabase table is empty, return local blogs
      return this.getBlogs();
    } catch (err) {
      console.warn('Failed to query Supabase, using local fallback:', err);
      return this.getBlogs();
    }
  },

  async addBlogAsync(blog: Omit<BlogItem, 'id'>): Promise<BlogItem> {
    const newId = 'blog-' + Date.now();
    const newBlog: BlogItem = {
      ...blog,
      id: newId
    };

    // Save locally first
    const blogs = this.getBlogs();
    const updated = [newBlog, ...blogs];
    this.saveBlogs(updated);

    // Save to Supabase Cloud DB
    const supabase = getSupabase();
    if (supabase && isSupabaseConfigured()) {
      try {
        const dbPayload = toDbBlog(newBlog);
        const { error } = await supabase.from('blogs').insert(dbPayload);
        if (error) {
          console.error('Supabase insert blog error:', error.message);
        }
      } catch (err) {
        console.error('Failed to insert into Supabase:', err);
      }
    }

    return newBlog;
  },

  async updateBlogAsync(id: string, updatedFields: Partial<BlogItem>): Promise<BlogItem | null> {
    const blogs = this.getBlogs();
    const index = blogs.findIndex((b) => b.id === id);
    if (index === -1) return null;

    const merged = { ...blogs[index], ...updatedFields };
    blogs[index] = merged;
    this.saveBlogs(blogs);

    // Update in Supabase
    const supabase = getSupabase();
    if (supabase && isSupabaseConfigured()) {
      try {
        const dbPayload = toDbBlog(merged);
        delete dbPayload.id; // don't update primary key
        const { error } = await supabase
          .from('blogs')
          .update(dbPayload)
          .eq('id', id);
        if (error) {
          console.error('Supabase update blog error:', error.message);
        }
      } catch (err) {
        console.error('Failed to update in Supabase:', err);
      }
    }

    return merged;
  },

  async deleteBlogAsync(id: string): Promise<boolean> {
    const blogs = this.getBlogs();
    const updated = blogs.filter((b) => b.id !== id);
    this.saveBlogs(updated);

    // Delete in Supabase
    const supabase = getSupabase();
    if (supabase && isSupabaseConfigured()) {
      try {
        const { error } = await supabase.from('blogs').delete().eq('id', id);
        if (error) {
          console.error('Supabase delete blog error:', error.message);
        }
      } catch (err) {
        console.error('Failed to delete in Supabase:', err);
      }
    }

    return true;
  },

  // Legacy sync wrappers
  addBlog(blog: Omit<BlogItem, 'id'>): BlogItem {
    this.addBlogAsync(blog);
    const newBlog: BlogItem = {
      ...blog,
      id: 'blog-' + Date.now()
    };
    return newBlog;
  },

  updateBlog(id: string, updatedFields: Partial<BlogItem>): BlogItem | null {
    this.updateBlogAsync(id, updatedFields);
    const blogs = this.getBlogs();
    const index = blogs.findIndex((b) => b.id === id);
    return index !== -1 ? { ...blogs[index], ...updatedFields } : null;
  },

  deleteBlog(id: string): boolean {
    this.deleteBlogAsync(id);
    return true;
  },

  // --- SYNC INITIAL BLOGS TO SUPABASE (One-Click Migration) ---
  async syncInitialBlogsToSupabase(): Promise<{ success: boolean; count: number; message: string }> {
    const supabase = getSupabase();
    if (!supabase || !isSupabaseConfigured()) {
      return {
        success: false,
        count: 0,
        message: 'Supabase is not configured. Please save your Supabase URL & Anon Key first.'
      };
    }

    try {
      const allToSync = this.getBlogs();
      const payloads = allToSync.map(toDbBlog);

      // Upsert in batches of 25
      const batchSize = 25;
      let totalSynced = 0;

      for (let i = 0; i < payloads.length; i += batchSize) {
        const chunk = payloads.slice(i, i + batchSize);
        const { error } = await supabase
          .from('blogs')
          .upsert(chunk, { onConflict: 'slug' });

        if (error) {
          throw new Error(`Batch ${i / batchSize + 1} failed: ${error.message}`);
        }
        totalSynced += chunk.length;
      }

      return {
        success: true,
        count: totalSynced,
        message: `Successfully synced ${totalSynced} blogs to Supabase Cloud Database!`
      };
    } catch (err: any) {
      return {
        success: false,
        count: 0,
        message: `Sync failed: ${err.message}`
      };
    }
  },

  // --- PRODUCTS ---
  getProducts(): ProductItem[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      if (!data) {
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
        return INITIAL_PRODUCTS;
      }
      return JSON.parse(data);
    } catch {
      return INITIAL_PRODUCTS;
    }
  },

  saveProducts(products: ProductItem[]) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  },

  addProduct(prod: Omit<ProductItem, 'id'>): ProductItem {
    const prods = this.getProducts();
    const newProd: ProductItem = {
      ...prod,
      id: 'prod-' + Date.now()
    };
    const updated = [newProd, ...prods];
    this.saveProducts(updated);
    return newProd;
  },

  updateProduct(id: string, updatedFields: Partial<ProductItem>): ProductItem | null {
    const prods = this.getProducts();
    const index = prods.findIndex((p) => p.id === id);
    if (index === -1) return null;
    prods[index] = { ...prods[index], ...updatedFields };
    this.saveProducts(prods);
    return prods[index];
  },

  deleteProduct(id: string): boolean {
    const prods = this.getProducts();
    const updated = prods.filter((p) => p.id !== id);
    this.saveProducts(updated);
    return true;
  },

  // --- MARKET RATES ---
  getMarketRates(): MarketRate[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.MARKET_RATES);
      if (!data) {
        localStorage.setItem(STORAGE_KEYS.MARKET_RATES, JSON.stringify(INITIAL_MARKET_RATES));
        return INITIAL_MARKET_RATES;
      }
      return JSON.parse(data);
    } catch {
      return INITIAL_MARKET_RATES;
    }
  },

  updateMarketRate(id: string, updatedFields: Partial<MarketRate>): MarketRate | null {
    const rates = this.getMarketRates();
    const index = rates.findIndex((r) => r.id === id);
    if (index === -1) return null;
    rates[index] = { ...rates[index], ...updatedFields };
    localStorage.setItem(STORAGE_KEYS.MARKET_RATES, JSON.stringify(rates));
    return rates[index];
  },

  addMarketRate(rate: Omit<MarketRate, 'id'>): MarketRate {
    const rates = this.getMarketRates();
    const newRate: MarketRate = {
      ...rate,
      id: 'mr-' + Date.now()
    };
    const updated = [...rates, newRate];
    localStorage.setItem(STORAGE_KEYS.MARKET_RATES, JSON.stringify(updated));
    return newRate;
  },

  deleteMarketRate(id: string): boolean {
    const rates = this.getMarketRates();
    const updated = rates.filter((r) => r.id !== id);
    localStorage.setItem(STORAGE_KEYS.MARKET_RATES, JSON.stringify(updated));
    return true;
  },

  // --- VIDEOS ---
  getVideos(): VideoItem[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.VIDEOS);
      if (!data) {
        localStorage.setItem(STORAGE_KEYS.VIDEOS, JSON.stringify(INITIAL_VIDEOS));
        return INITIAL_VIDEOS;
      }
      return JSON.parse(data);
    } catch {
      return INITIAL_VIDEOS;
    }
  },

  updateVideo(id: string, updatedFields: Partial<VideoItem>): VideoItem | null {
    const vids = this.getVideos();
    const index = vids.findIndex((v) => v.id === id);
    if (index === -1) return null;
    vids[index] = { ...vids[index], ...updatedFields };
    localStorage.setItem(STORAGE_KEYS.VIDEOS, JSON.stringify(vids));
    return vids[index];
  },

  // --- INQUIRIES / LEADS ---
  getInquiries(): ContactInquiry[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  addInquiry(inquiry: Omit<ContactInquiry, 'id' | 'date'>): ContactInquiry {
    const list = this.getInquiries();
    const item: ContactInquiry = {
      ...inquiry,
      id: 'inq-' + Date.now(),
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };
    const updated = [item, ...list];
    localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(updated));
    return item;
  },

  // --- CLOUD SETTINGS ---
  getCloudSettings(): CloudSettings {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CLOUD_SETTINGS);
      return data ? JSON.parse(data) : { cloudinaryCloudName: '', cloudinaryPreset: '', supabaseUrl: '', supabaseAnonKey: '' };
    } catch {
      return { cloudinaryCloudName: '', cloudinaryPreset: '', supabaseUrl: '', supabaseAnonKey: '' };
    }
  },

  saveCloudSettings(settings: CloudSettings) {
    localStorage.setItem(STORAGE_KEYS.CLOUD_SETTINGS, JSON.stringify(settings));
  },

  // --- IMAGE UPLOAD (Supabase Storage First, Cloudinary Fallback) ---
  async uploadImage(file: File): Promise<string> {
    const supabase = getSupabase();
    
    // 1. Try Supabase Storage first if configured
    if (supabase && isSupabaseConfigured()) {
      try {
        const fileExt = file.name.split('.').pop() || 'jpg';
        const cleanName = file.name.replace(/[^a-zA-Z0-9]/g, '_').slice(0, 20);
        const fileName = `${Date.now()}_${cleanName}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from('blog-images')
          .upload(fileName, file, {
            cacheControl: '3600',
            upsert: true
          });

        if (!uploadError) {
          const { data } = supabase.storage.from('blog-images').getPublicUrl(fileName);
          if (data?.publicUrl) {
            return data.publicUrl;
          }
        } else {
          console.warn('Supabase storage upload error:', uploadError.message);
        }
      } catch (err) {
        console.warn('Supabase storage failed, trying fallback:', err);
      }
    }

    // 2. Try Cloudinary if configured
    const settings = this.getCloudSettings();
    if (settings.cloudinaryCloudName && settings.cloudinaryPreset) {
      return this.uploadToCloudinary(file);
    }

    // 3. Fallback to Local DataURL
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve(reader.result as string);
      };
      reader.readAsDataURL(file);
    });
  },

  // --- CLOUDINARY DIRECT UPLOAD ---
  async uploadToCloudinary(file: File, cloudName?: string, preset?: string): Promise<string> {
    const settings = this.getCloudSettings();
    const cName = cloudName || settings.cloudinaryCloudName;
    const cPreset = preset || settings.cloudinaryPreset;

    if (!cName || !cPreset) {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          resolve(reader.result as string);
        };
        reader.readAsDataURL(file);
      });
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', cPreset);

    const res = await fetch(`https://api.cloudinary.com/v1_1/${cName}/image/upload`, {
      method: 'POST',
      body: formData
    });

    if (!res.ok) {
      throw new Error(`Cloudinary upload failed: ${res.statusText}`);
    }

    const data = await res.json();
    return data.secure_url;
  },

  // --- BACKUP & RESET ---
  exportAllData() {
    const exportObj = {
      blogs: this.getBlogs(),
      products: this.getProducts(),
      marketRates: this.getMarketRates(),
      videos: this.getVideos(),
      inquiries: this.getInquiries(),
      cloudSettings: this.getCloudSettings(),
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(exportObj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `travel-trade-database-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },

  resetToDefault() {
    localStorage.removeItem(STORAGE_KEYS.BLOGS);
    localStorage.removeItem(STORAGE_KEYS.PRODUCTS);
    localStorage.removeItem(STORAGE_KEYS.MARKET_RATES);
    localStorage.removeItem(STORAGE_KEYS.VIDEOS);
    window.location.reload();
  }
};

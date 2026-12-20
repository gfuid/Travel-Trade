import React, { useState, useEffect } from 'react';
import {
  ArrowDown,
  ArrowUp,
  LayoutDashboard,
  FileText,
  TrendingUp,
  Package,
  Inbox,
  Plus,
  Trash2,
  Edit3,
  Upload,
  Download,
  RotateCcw,
  Search,
  ArrowLeft,
  Cloud,
  Save,
  Database,
  CheckCircle2,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import {
  BlogItem,
  ProductItem,
  MarketRate,
  VideoItem,
  ContactInquiry
} from '../data/initialData';
import { storageService, CloudSettings, sortBlogsByDate } from '../services/storageService';
import { testSupabaseConnection } from '../services/supabaseClient';

interface AdminDashboardProps {
  onBackToWebsite: () => void;
  onDataChanged: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  onBackToWebsite,
  onDataChanged
}) => {
  const [activeTab, setActiveTab] = useState<
    'overview' | 'blogs' | 'market' | 'products' | 'videos' | 'inquiries' | 'settings'
  >('overview');

  // Local state mirrored from storageService
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [rates, setRates] = useState<MarketRate[]>([]);
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [cloudSettings, setCloudSettings] = useState<CloudSettings>({
    cloudinaryCloudName: '',
    cloudinaryPreset: '',
    supabaseUrl: '',
    supabaseAnonKey: ''
  });
  const [supabaseTestStatus, setSupabaseTestStatus] = useState<{
    tested: boolean;
    success: boolean;
    message: string;
    blogCount?: number;
  } | null>(null);
  const [isTestingSupabase, setIsTestingSupabase] = useState(false);
  const [isSyncingBlogs, setIsSyncingBlogs] = useState(false);
  const [syncStatus, setSyncStatus] = useState<{ success?: boolean; message?: string } | null>(null);

  // Modal states for Blogs
  const [blogModalOpen, setBlogModalOpen] = useState(false);
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);
  const [blogForm, setBlogForm] = useState({
    name: '',
    slug: '',
    desc: '',
    content: '',
    img: '',
    author: 'Athish Ravikanth',
    readTime: '4 min read',
    language: 'English',
    category: 'International Trade',
    date: new Date().toISOString().slice(0, 10)
  });
  const [blogFormTab, setBlogFormTab] = useState<'general' | 'content' | 'image' | 'categories'>('general');
  const [slugTouched, setSlugTouched] = useState(false);
  const [blogFormError, setBlogFormError] = useState('');
  const [blogDateSort, setBlogDateSort] = useState<'desc' | 'asc'>('desc');
  const [imageUploading, setImageUploading] = useState(false);
  const [imageUploadSuccess, setImageUploadSuccess] = useState('');

  // Search filter for blogs
  const [blogSearch, setBlogSearch] = useState('');

  // Modal states for Product
  const [prodModalOpen, setProdModalOpen] = useState(false);
  const [editingProdId, setEditingProdId] = useState<string | null>(null);
  const [prodForm, setProdForm] = useState({
    name: '',
    slug: '',
    desc: '',
    image: '',
    price: 'Market Price / On Inquiry',
    category: 'Agri Seeds & Commodities'
  });

  // Modal states for Market Rate
  const [rateModalOpen, setRateModalOpen] = useState(false);
  const [editingRateId, setEditingRateId] = useState<string | null>(null);
  const [rateForm, setRateForm] = useState<{
    name: string;
    price: string;
    lastUpdate: string;
    trend: string;
    trendType: 'upward' | 'downward' | 'stable';
  }>({
    name: '',
    price: '',
    lastUpdate: '08th Oct 2023',
    trend: 'Stable',
    trendType: 'stable'
  });

  // Load all data on mount
  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = async () => {
    const freshBlogs = await storageService.fetchBlogsAsync();
    setBlogs(freshBlogs);
    setProducts(storageService.getProducts());
    setRates(storageService.getMarketRates());
    setVideos(storageService.getVideos());
    setInquiries(storageService.getInquiries());
    setCloudSettings(storageService.getCloudSettings());
  };

  // --- BLOG ACTIONS ---
  const handleOpenNewBlog = () => {
    setEditingBlogId(null);
    setBlogForm({
      name: '',
      slug: '',
      desc: '',
      content: '',
      img: '',
      author: 'Athish Ravikanth',
      readTime: '4 min read',
      language: 'English',
      category: 'International Trade',
      date: new Date().toISOString().slice(0, 10)
    });
    setBlogFormTab('general');
    setSlugTouched(false);
    setBlogFormError('');
    setImageUploadSuccess('');
    setBlogModalOpen(true);
  };

  const handleEditBlog = (b: BlogItem) => {
    setEditingBlogId(b.id);
    setBlogForm({
      name: b.name,
      slug: b.slug,
      desc: b.desc,
      content: b.content || b.desc,
      img: b.img,
      author: b.author,
      readTime: b.readTime,
      language: b.language || 'English',
      category: b.category || 'International Trade',
      date: (b.date || '').slice(0, 10) || new Date().toISOString().slice(0, 10)
    });
    setBlogFormTab('general');
    setSlugTouched(true);
    setBlogFormError('');
    setImageUploadSuccess('');
    setBlogModalOpen(true);
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogForm.name.trim()) {
      setBlogFormTab('general');
      setBlogFormError('Please enter a post title.');
      return;
    }
    if (!blogForm.desc.trim()) {
      setBlogFormTab('general');
      setBlogFormError('Please enter a short post description.');
      return;
    }
    setBlogFormError('');

    const slug =
      blogForm.slug ||
      blogForm.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');

    const finalImg =
      blogForm.img ||
      'https://images.unsplash.com/photo-1589924086389-f14f1ddf64b1?auto=format&fit=crop&w=600&q=80';

    if (editingBlogId) {
      await storageService.updateBlogAsync(editingBlogId, {
        ...blogForm,
        slug,
        img: finalImg
      });
    } else {
      await storageService.addBlogAsync({
        ...blogForm,
        slug,
        img: finalImg
      });
    }

    await refreshData();
    onDataChanged();
    setBlogModalOpen(false);
  };

  const handleDeleteBlog = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      await storageService.deleteBlogAsync(id);
      await refreshData();
      onDataChanged();
    }
  };

  // Handle Supabase Storage / Cloudinary Image Upload
  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImageUploading(true);
    setImageUploadSuccess('');
    try {
      const url = await storageService.uploadImage(file);
      setBlogForm((prev) => ({ ...prev, img: url }));
      setImageUploadSuccess(
        cloudSettings.supabaseUrl
          ? 'Uploaded to Supabase Cloud Storage (100% Free CDN)!'
          : cloudSettings.cloudinaryCloudName
          ? 'Uploaded to Cloudinary CDN successfully!'
          : 'Saved in Local Storage (Configure Supabase in Settings for Global CDN)!'
      );
    } catch (err: any) {
      alert('Upload failed: ' + err.message);
    } finally {
      setImageUploading(false);
    }
  };

  // --- MARKET RATE ACTIONS ---
  const handleOpenNewRate = () => {
    setEditingRateId(null);
    setRateForm({
      name: '',
      price: '',
      lastUpdate: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }),
      trend: 'Stable',
      trendType: 'stable'
    });
    setRateModalOpen(true);
  };

  const handleEditRate = (r: MarketRate) => {
    setEditingRateId(r.id);
    setRateForm({
      name: r.name,
      price: r.price,
      lastUpdate: r.lastUpdate,
      trend: r.trend,
      trendType: r.trendType
    });
    setRateModalOpen(true);
  };

  const handleSaveRate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rateForm.name || !rateForm.price) return;

    if (editingRateId) {
      storageService.updateMarketRate(editingRateId, rateForm);
    } else {
      storageService.addMarketRate(rateForm);
    }

    refreshData();
    onDataChanged();
    setRateModalOpen(false);
  };

  const handleDeleteRate = (id: string) => {
    if (window.confirm('Delete this market commodity rate?')) {
      storageService.deleteMarketRate(id);
      refreshData();
      onDataChanged();
    }
  };

  // --- PRODUCT ACTIONS ---
  const handleOpenNewProduct = () => {
    setEditingProdId(null);
    setProdForm({
      name: '',
      slug: '',
      desc: '',
      image: '',
      price: 'Market Price / On Inquiry',
      category: 'Agri Seeds & Commodities'
    });
    setProdModalOpen(true);
  };

  const handleEditProduct = (p: ProductItem) => {
    setEditingProdId(p.id);
    setProdForm({
      name: p.name,
      slug: p.slug,
      desc: p.desc,
      image: p.image,
      price: p.price || 'Market Price / On Inquiry',
      category: p.category || 'Agri Seeds & Commodities'
    });
    setProdModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodForm.name) return;

    const slug =
      prodForm.slug ||
      prodForm.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');

    if (editingProdId) {
      storageService.updateProduct(editingProdId, { ...prodForm, slug });
    } else {
      storageService.addProduct({ ...prodForm, slug });
    }

    refreshData();
    onDataChanged();
    setProdModalOpen(false);
  };

  const handleDeleteProduct = (id: string) => {
    if (window.confirm('Delete this product from catalog?')) {
      storageService.deleteProduct(id);
      refreshData();
      onDataChanged();
    }
  };

  // --- SAVE SETTINGS ---
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    storageService.saveCloudSettings(cloudSettings);
    alert('Cloud & Database Settings saved successfully!');
    await refreshData();
  };

  const handleTestSupabase = async () => {
    setIsTestingSupabase(true);
    setSupabaseTestStatus(null);
    try {
      const res = await testSupabaseConnection(
        cloudSettings.supabaseUrl,
        cloudSettings.supabaseAnonKey
      );
      setSupabaseTestStatus({
        tested: true,
        success: res.success,
        message: res.message,
        blogCount: res.blogCount
      });
    } catch (err: any) {
      setSupabaseTestStatus({
        tested: true,
        success: false,
        message: err.message
      });
    } finally {
      setIsTestingSupabase(false);
    }
  };

  const handleSyncBlogsToSupabase = async () => {
    if (
      !window.confirm(
        'Sync all 87 pre-extracted blogs to Supabase Cloud Database? This will ensure all blogs are accessible globally by anyone visiting the site.'
      )
    ) {
      return;
    }
    setIsSyncingBlogs(true);
    setSyncStatus(null);
    try {
      const res = await storageService.syncInitialBlogsToSupabase();
      setSyncStatus({
        success: res.success,
        message: res.message
      });
      if (res.success) {
        await refreshData();
        onDataChanged();
      }
    } catch (err: any) {
      setSyncStatus({
        success: false,
        message: err.message
      });
    } finally {
      setIsSyncingBlogs(false);
    }
  };

  const filteredBlogs = sortBlogsByDate(
    blogs.filter(
      (b) =>
        b.name.toLowerCase().includes(blogSearch.toLowerCase()) ||
        b.desc.toLowerCase().includes(blogSearch.toLowerCase())
    ),
    blogDateSort
  );

  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 flex flex-col font-['DM_Sans']">
      
      {/* Top Navbar */}
      <header className="h-16 bg-zinc-950 border-b border-zinc-800 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#f97316] flex items-center justify-center font-bold text-white shadow-md">
            TT
          </div>
          <div>
            <h1 className="font-bold text-base text-white tracking-wide font-['Poppins']">
              Travel &amp; Trade Console
            </h1>
            <div className="text-[11px] text-zinc-400">Admin Control Center</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => storageService.exportAllData()}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold rounded-lg border border-zinc-700 transition-colors"
            title="Download full JSON database backup"
          >
            <Download size={14} />
            <span>Export Backup</span>
          </button>

          <button
            onClick={onBackToWebsite}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm transition-all"
          >
            <ArrowLeft size={14} />
            <span>View Live Site</span>
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Sidebar Nav */}
        <aside className="w-full md:w-64 bg-zinc-950 border-r border-zinc-800 p-4 space-y-1 shrink-0">
          <button
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              activeTab === 'overview'
                ? 'bg-[#f97316] text-white font-bold'
                : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
            }`}
          >
            <LayoutDashboard size={18} />
            <span>Dashboard Overview</span>
          </button>

          <button
            onClick={() => setActiveTab('blogs')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              activeTab === 'blogs'
                ? 'bg-[#f97316] text-white font-bold'
                : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <FileText size={18} />
              <span>Blogs &amp; Articles</span>
            </div>
            <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300 font-semibold">
              {blogs.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('market')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              activeTab === 'market'
                ? 'bg-[#f97316] text-white font-bold'
                : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <TrendingUp size={18} />
              <span>Market Rates</span>
            </div>
            <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300 font-semibold">
              {rates.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              activeTab === 'products'
                ? 'bg-[#f97316] text-white font-bold'
                : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <Package size={18} />
              <span>Product Catalog</span>
            </div>
            <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300 font-semibold">
              {products.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('inquiries')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              activeTab === 'inquiries'
                ? 'bg-[#f97316] text-white font-bold'
                : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <Inbox size={18} />
              <span>Inquiries &amp; Leads</span>
            </div>
            <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-900 text-emerald-300 font-semibold">
              {inquiries.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              activeTab === 'settings'
                ? 'bg-[#f97316] text-white font-bold'
                : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
            }`}
          >
            <Cloud size={18} />
            <span>Cloudinary / Storage</span>
          </button>
        </aside>

        {/* Workspace Area */}
        <main className="flex-1 p-6 sm:p-8 overflow-y-auto">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8 max-w-6xl">
              <div>
                <h2 className="text-2xl font-bold text-white font-['Poppins']">Platform Overview</h2>
                <p className="text-sm text-zinc-400 mt-1">
                  Manage all public website content, commodity rates, and blog publications in real time.
                </p>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Total Articles</span>
                    <FileText className="text-[#f97316]" size={20} />
                  </div>
                  <div className="text-3xl font-extrabold text-white mt-3">{blogs.length}</div>
                  <div className="text-xs text-zinc-500 mt-1">Multi-lingual global articles</div>
                </div>

                <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Market Benchmarks</span>
                    <TrendingUp className="text-[#00b090]" size={20} />
                  </div>
                  <div className="text-3xl font-extrabold text-white mt-3">{rates.length}</div>
                  <div className="text-xs text-zinc-500 mt-1">Live Mandi rate items</div>
                </div>

                <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Commodities &amp; Seeds</span>
                    <Package className="text-amber-400" size={20} />
                  </div>
                  <div className="text-3xl font-extrabold text-white mt-3">{products.length}</div>
                  <div className="text-xs text-zinc-500 mt-1">In store catalog</div>
                </div>

                <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Leads Logged</span>
                    <Inbox className="text-emerald-400" size={20} />
                  </div>
                  <div className="text-3xl font-extrabold text-white mt-3">{inquiries.length}</div>
                  <div className="text-xs text-zinc-500 mt-1">Inquiries from contact form</div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800 space-y-4">
                <h3 className="font-bold text-lg text-white">Quick Operations</h3>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={handleOpenNewBlog}
                    className="px-4 py-2.5 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold uppercase rounded-xl flex items-center gap-2"
                  >
                    <Plus size={16} />
                    <span>Publish New Blog</span>
                  </button>

                  <button
                    onClick={handleOpenNewRate}
                    className="px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold uppercase rounded-xl flex items-center gap-2"
                  >
                    <TrendingUp size={16} />
                    <span>Update Commodity Rates</span>
                  </button>

                  <button
                    onClick={handleOpenNewProduct}
                    className="px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold uppercase rounded-xl flex items-center gap-2"
                  >
                    <Package size={16} />
                    <span>Add New Product</span>
                  </button>

                  <button
                    onClick={() => {
                      if (window.confirm('Reset all data back to original scraped state?')) {
                        storageService.resetToDefault();
                      }
                    }}
                    className="px-4 py-2.5 bg-rose-950/60 hover:bg-rose-900 text-rose-300 text-xs font-bold uppercase rounded-xl border border-rose-800/50 flex items-center gap-2"
                  >
                    <RotateCcw size={15} />
                    <span>Reset Factory Data</span>
                  </button>
                </div>
              </div>

              {/* Recent Inquiries Preview */}
              <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-base text-white">Latest Inquiries Received</h3>
                  <button
                    onClick={() => setActiveTab('inquiries')}
                    className="text-xs font-semibold text-[#f97316] hover:underline"
                  >
                    View All ({inquiries.length})
                  </button>
                </div>

                {inquiries.length === 0 ? (
                  <div className="text-center py-8 text-zinc-500 text-sm">
                    No inquiries received yet. Submit the contact form on homepage to test!
                  </div>
                ) : (
                  <div className="space-y-3">
                    {inquiries.slice(0, 3).map((inq) => (
                      <div
                        key={inq.id}
                        className="p-4 bg-zinc-900 rounded-xl border border-zinc-800/80 flex items-start justify-between"
                      >
                        <div>
                          <div className="font-bold text-sm text-white">{inq.name}</div>
                          <div className="text-xs text-zinc-400">{inq.email} • {inq.phone || 'No phone'}</div>
                          <p className="text-xs text-zinc-300 mt-1 line-clamp-1">{inq.message}</p>
                        </div>
                        <div className="text-[11px] text-zinc-500 whitespace-nowrap">{inq.date}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: BLOGS & ARTICLES */}
          {activeTab === 'blogs' && (
            <div className="space-y-6 max-w-6xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-white font-['Poppins']">
                    Manage Blogs &amp; Articles
                  </h2>
                  <p className="text-sm text-zinc-400 mt-0.5">
                    {blogs.length} published articles on agricultural trends &amp; export events.
                  </p>
                </div>

                <button
                  onClick={handleOpenNewBlog}
                  className="px-5 py-2.5 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold uppercase tracking-wider rounded-xl flex items-center gap-2 self-start"
                >
                  <Plus size={16} />
                  <span>Add New Blog</span>
                </button>
              </div>

              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                <input
                  type="text"
                  placeholder="Filter articles by title or keyword..."
                  value={blogSearch}
                  onChange={(e) => setBlogSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#f97316]"
                />
              </div>

              {/* Blogs Table */}
              <div className="bg-zinc-950 rounded-2xl border border-zinc-800 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-zinc-900 border-b border-zinc-800 text-zinc-400 text-xs uppercase font-bold">
                        <th className="py-3 px-4">Article</th>
                        <th className="py-3 px-4">Author</th>
                        <th className="py-3 px-4">
                          <button
                            type="button"
                            onClick={() => setBlogDateSort((d) => (d === 'desc' ? 'asc' : 'desc'))}
                            className="inline-flex items-center gap-1 uppercase font-bold hover:text-white"
                            title={blogDateSort === 'desc' ? 'Newest first (click for oldest first)' : 'Oldest first (click for newest first)'}
                          >
                            Date
                            {blogDateSort === 'desc' ? <ArrowDown size={13} /> : <ArrowUp size={13} />}
                          </button>
                        </th>
                        <th className="py-3 px-4">Read Time</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800/80">
                      {filteredBlogs.map((b) => (
                        <tr key={b.id} className="hover:bg-zinc-900/60 transition-colors">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={b.img}
                                alt=""
                                className="w-12 h-12 rounded-lg object-cover bg-zinc-800 shrink-0"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src =
                                    'https://images.unsplash.com/photo-1589924086389-f14f1ddf64b1?auto=format&fit=crop&w=100&q=80';
                                }}
                              />
                              <div>
                                <div className="font-bold text-white line-clamp-1 max-w-md">
                                  {b.name}
                                </div>
                                <div className="text-xs text-zinc-500 line-clamp-1 max-w-md">
                                  {b.desc}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-zinc-300 whitespace-nowrap">{b.author}</td>
                          <td className="py-3 px-4 text-zinc-400 whitespace-nowrap">{b.date?.slice(0, 10)}</td>
                          <td className="py-3 px-4 text-zinc-400 whitespace-nowrap">{b.readTime}</td>
                          <td className="py-3 px-4 text-right whitespace-nowrap space-x-2">
                            <button
                              onClick={() => handleEditBlog(b)}
                              className="p-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg transition-colors"
                              title="Edit"
                            >
                              <Edit3 size={15} />
                            </button>
                            <button
                              onClick={() => handleDeleteBlog(b.id)}
                              className="p-1.5 bg-rose-950/50 hover:bg-rose-900 text-rose-300 rounded-lg transition-colors"
                              title="Delete"
                            >
                              <Trash2 size={15} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: MARKET RATES */}
          {activeTab === 'market' && (
            <div className="space-y-6 max-w-4xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white font-['Poppins']">
                    Commodity Price Desk
                  </h2>
                  <p className="text-sm text-zinc-400 mt-0.5">
                    Update live benchmark prices displayed on the homepage table and marquee ticker.
                  </p>
                </div>

                <button
                  onClick={handleOpenNewRate}
                  className="px-4 py-2 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold uppercase rounded-xl flex items-center gap-1.5"
                >
                  <Plus size={15} />
                  <span>Add Rate</span>
                </button>
              </div>

              <div className="bg-zinc-950 rounded-2xl border border-zinc-800 overflow-hidden divide-y divide-zinc-800/80">
                {rates.map((r) => (
                  <div key={r.id} className="p-4 sm:p-5 flex items-center justify-between gap-4">
                    <div>
                      <div className="text-lg font-bold text-white">{r.name}</div>
                      <div className="flex items-center gap-3 text-xs text-zinc-400 mt-1">
                        <span className="font-mono text-emerald-400 font-semibold">{r.price}</span>
                        <span>•</span>
                        <span>Updated: {r.lastUpdate}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                          r.trendType === 'upward'
                            ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                            : r.trendType === 'downward'
                            ? 'bg-rose-950 text-rose-300 border border-rose-800'
                            : 'bg-zinc-800 text-zinc-300'
                        }`}
                      >
                        {r.trend}
                      </span>

                      <button
                        onClick={() => handleEditRate(r)}
                        className="p-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg transition-colors"
                        title="Edit Price"
                      >
                        <Edit3 size={15} />
                      </button>

                      <button
                        onClick={() => handleDeleteRate(r.id)}
                        className="p-2 bg-rose-950/50 hover:bg-rose-900 text-rose-300 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: PRODUCTS */}
          {activeTab === 'products' && (
            <div className="space-y-6 max-w-6xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white font-['Poppins']">Product Catalog</h2>
                  <p className="text-sm text-zinc-400 mt-0.5">
                    Manage commodities and retail superfood seed packages.
                  </p>
                </div>

                <button
                  onClick={handleOpenNewProduct}
                  className="px-4 py-2 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold uppercase rounded-xl flex items-center gap-1.5"
                >
                  <Plus size={15} />
                  <span>Add Product</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {products.map((p) => (
                  <div
                    key={p.id}
                    className="bg-zinc-950 rounded-2xl border border-zinc-800 overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-44 bg-zinc-900 flex items-center justify-center p-3 relative">
                        <img
                          src={p.image}
                          alt=""
                          className="max-h-full max-w-full object-contain"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              'https://cdn.zyrosite.com/cdn-ecommerce/store_01H9ZX1TW60JG7RM3SKVYPXYWE%2Fassets%2F1743686374695-chia-seeds-4016352_1280.jpg';
                          }}
                        />
                      </div>
                      <div className="p-4">
                        <h4 className="font-bold text-base text-white">{p.name}</h4>
                        <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{p.desc}</p>
                      </div>
                    </div>

                    <div className="p-4 pt-0 flex items-center justify-between border-t border-zinc-900">
                      <span className="text-xs text-zinc-500">{p.price || 'Market Rate'}</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditProduct(p)}
                          className="p-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg"
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(p.id)}
                          className="p-1.5 bg-rose-950/50 hover:bg-rose-900 text-rose-300 rounded-lg"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: INQUIRIES & LEADS */}
          {activeTab === 'inquiries' && (
            <div className="space-y-6 max-w-4xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white font-['Poppins']">
                    Inquiries &amp; Leads Inbox
                  </h2>
                  <p className="text-sm text-zinc-400 mt-0.5">
                    Messages submitted by buyers and visitors from the public website contact &amp; newsletter forms.
                  </p>
                </div>

                <button
                  onClick={() => {
                    const blob = new Blob([JSON.stringify(inquiries, null, 2)], {
                      type: 'application/json'
                    });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `leads-${new Date().toISOString().slice(0, 10)}.json`;
                    a.click();
                  }}
                  className="px-3.5 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5"
                >
                  <Download size={14} />
                  <span>Export Leads</span>
                </button>
              </div>

              {inquiries.length === 0 ? (
                <div className="p-12 text-center bg-zinc-950 rounded-2xl border border-zinc-800 text-zinc-500 text-sm">
                  No inquiries received yet. Fill out the contact form on the live website to see entries here!
                </div>
              ) : (
                <div className="space-y-4">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-base font-bold text-white">{inq.name}</h4>
                          <div className="text-xs text-[#f97316]">{inq.email} • {inq.phone || 'No phone'}</div>
                        </div>
                        <div className="text-xs text-zinc-500 font-mono">{inq.date}</div>
                      </div>

                      {inq.subject && (
                        <div className="text-xs font-semibold text-emerald-400 bg-emerald-950/60 inline-block px-2.5 py-0.5 rounded border border-emerald-800/60">
                          {inq.subject}
                        </div>
                      )}

                      <p className="text-sm text-zinc-300 bg-zinc-900/80 p-3.5 rounded-xl border border-zinc-800">
                        {inq.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 6: SUPABASE & CLOUDINARY SETTINGS */}
          {activeTab === 'settings' && (
            <div className="space-y-8 max-w-4xl">
              <div>
                <h2 className="text-2xl font-bold text-white font-['Poppins'] flex items-center gap-2">
                  <Database className="text-emerald-400" />
                  <span>Free Cloud Database &amp; Storage Settings</span>
                </h2>
                <p className="text-sm text-zinc-400 mt-1">
                  Connect 100% free Supabase (PostgreSQL DB + 1GB Image Storage) so anyone in the world can read blogs and your admin updates appear instantly.
                </p>
              </div>

              {/* SECTION 1: SUPABASE CLOUD DATABASE (RECOMMENDED) */}
              <div className="bg-zinc-950 p-6 sm:p-8 rounded-2xl border border-zinc-800 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold text-white">Supabase Cloud Database &amp; Media CDN</span>
                      <span className="px-2.5 py-0.5 text-[10px] font-black tracking-wider uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full">
                        100% Free Forever
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      No backend hosting required. Direct high-speed connection from your website.
                    </p>
                  </div>

                  {/* Status Indicator */}
                  {supabaseTestStatus && (
                    <div
                      className={`text-xs px-3 py-1.5 rounded-xl border flex items-center gap-2 ${
                        supabaseTestStatus.success
                          ? 'bg-emerald-950/60 border-emerald-700/60 text-emerald-300'
                          : 'bg-rose-950/60 border-rose-700/60 text-rose-300'
                      }`}
                    >
                      {supabaseTestStatus.success ? (
                        <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                      ) : (
                        <AlertCircle size={15} className="text-rose-400 shrink-0" />
                      )}
                      <span>{supabaseTestStatus.message}</span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                      Supabase Project URL *
                    </label>
                    <input
                      type="url"
                      placeholder="https://xyzabcdefg.supabase.co"
                      value={cloudSettings.supabaseUrl || ''}
                      onChange={(e) =>
                        setCloudSettings({ ...cloudSettings, supabaseUrl: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono text-xs"
                    />
                    <p className="text-[11px] text-zinc-500 mt-1">
                      Found in Supabase Dashboard ➔ Project Settings ➔ API ➔ Project URL
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                      Supabase Anon Public API Key *
                    </label>
                    <input
                      type="password"
                      placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                      value={cloudSettings.supabaseAnonKey || ''}
                      onChange={(e) =>
                        setCloudSettings({ ...cloudSettings, supabaseAnonKey: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono text-xs"
                    />
                    <p className="text-[11px] text-zinc-500 mt-1">
                      Found in Supabase Dashboard ➔ Project Settings ➔ API ➔ Project API keys (anon / public)
                    </p>
                  </div>
                </div>

                {/* Actions row: Test, Sync, Save */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleTestSupabase}
                    disabled={isTestingSupabase}
                    className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold uppercase rounded-xl flex items-center gap-2 border border-zinc-700 transition"
                  >
                    <RefreshCw size={14} className={isTestingSupabase ? 'animate-spin' : ''} />
                    <span>{isTestingSupabase ? 'Testing...' : 'Test Connection'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSyncBlogsToSupabase}
                    disabled={isSyncingBlogs}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase rounded-xl flex items-center gap-2 shadow-lg shadow-emerald-950 transition"
                  >
                    <Upload size={14} className={isSyncingBlogs ? 'animate-bounce' : ''} />
                    <span>{isSyncingBlogs ? 'Syncing...' : 'Sync All 87 Scraped Blogs to Supabase'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveSettings}
                    className="px-6 py-2.5 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold uppercase rounded-xl flex items-center gap-2 shadow-md transition ml-auto"
                  >
                    <Save size={15} />
                    <span>Save Settings</span>
                  </button>
                </div>

                {/* Sync status alert */}
                {syncStatus && (
                  <div
                    className={`p-3.5 rounded-xl border text-xs flex items-center gap-2 ${
                      syncStatus.success
                        ? 'bg-emerald-950/70 border-emerald-700 text-emerald-300'
                        : 'bg-rose-950/70 border-rose-700 text-rose-300'
                    }`}
                  >
                    {syncStatus.success ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                    <span>{syncStatus.message}</span>
                  </div>
                )}

                {/* Setup Instructions Box */}
                <div className="pt-4 border-t border-zinc-800 text-xs text-zinc-400 space-y-2.5 bg-zinc-900/60 p-4 rounded-xl border border-zinc-800">
                  <div className="font-bold text-zinc-200 flex items-center gap-2">
                    <span>⚡ Quick 2-Minute Supabase Free Setup Guide:</span>
                  </div>
                  <ol className="list-decimal list-inside space-y-1.5 text-zinc-300">
                    <li>
                      Create a free account at{' '}
                      <a
                        href="https://supabase.com"
                        target="_blank"
                        rel="noreferrer"
                        className="text-emerald-400 underline font-bold"
                      >
                        supabase.com
                      </a>{' '}
                      (Free tier, No credit card needed).
                    </li>
                    <li>Click <strong>New Project</strong>, give it any name (e.g. <em>Travel-Trade</em>), set a password and choose region.</li>
                    <li>
                      Go to the <strong>SQL Editor</strong> tab on the left, copy all code from{' '}
                      <code className="bg-zinc-800 px-1.5 py-0.5 rounded text-emerald-300">supabase_setup.sql</code> in your project, and click <strong>Run</strong>.
                    </li>
                    <li>Go to <strong>Project Settings ➔ API</strong>, copy the <strong>Project URL</strong> and <strong>anon key</strong>, paste them above, and click <strong>Save Settings</strong>.</li>
                    <li>Click <strong>Sync All 87 Scraped Blogs to Supabase</strong> — and your site is instantly live with all blogs worldwide!</li>
                  </ol>
                </div>
              </div>

              {/* SECTION 2: OPTIONAL CLOUDINARY SETTINGS */}
              <div className="bg-zinc-950 p-6 sm:p-8 rounded-2xl border border-zinc-800 space-y-5">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                  <div>
                    <h3 className="text-base font-bold text-white">Cloudinary Image CDN (Optional Alternate)</h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Optional alternate image hosting if you prefer Cloudinary over Supabase Storage.
                    </p>
                  </div>
                  <span className="text-xs text-zinc-500 font-mono">Optional</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                      Cloudinary Cloud Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. traveltrade-cdn"
                      value={cloudSettings.cloudinaryCloudName}
                      onChange={(e) =>
                        setCloudSettings({ ...cloudSettings, cloudinaryCloudName: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f97316]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                      Cloudinary Unsigned Upload Preset
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. travel_trade_preset"
                      value={cloudSettings.cloudinaryPreset}
                      onChange={(e) =>
                        setCloudSettings({ ...cloudSettings, cloudinaryPreset: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f97316]"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleSaveSettings}
                    className="px-6 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold uppercase rounded-xl flex items-center gap-2 border border-zinc-700 shadow-sm"
                  >
                    <Save size={15} />
                    <span>Save Cloudinary</span>
                  </button>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* MODAL: ADD / EDIT BLOG (Post settings) */}
      {blogModalOpen && (() => {
        const slugify = (t: string) =>
          t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
        const previewSlug = blogForm.slug || slugify(blogForm.name) || 'your-post-url';
        const fullUrl = `${window.location.origin}/blog/${previewSlug}`;
        const inputCls =
          'w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-xl text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#f97316]/60 focus:border-[#f97316]';
        const labelCls = 'block text-sm font-semibold text-zinc-200 mb-1.5';
        const tabs: { key: typeof blogFormTab; label: string }[] = [
          { key: 'general', label: 'General' },
          { key: 'content', label: 'Content' },
          { key: 'image', label: 'Featured image' },
          { key: 'categories', label: 'Categories' },
        ];
        return (
          <div
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto"
            onClick={() => setBlogModalOpen(false)}
          >
            <div
              className="bg-zinc-950 w-full max-w-2xl rounded-2xl border border-zinc-800 shadow-2xl flex flex-col max-h-[92dvh] my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 pt-5 pb-3">
                <div className="flex items-baseline gap-2">
                  <h3 className="text-xl font-bold text-white font-['Poppins']">Post settings</h3>
                  <span className="text-xs text-zinc-500">{editingBlogId ? 'Editing' : 'Draft'}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setBlogModalOpen(false)}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>

              {/* Tabs */}
              <div className="px-6 border-b border-zinc-800 flex gap-5 overflow-x-auto">
                {tabs.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setBlogFormTab(t.key)}
                    className={`py-2.5 text-sm font-semibold whitespace-nowrap border-b-2 -mb-px transition-colors ${
                      blogFormTab === t.key
                        ? 'border-[#f97316] text-[#f97316]'
                        : 'border-transparent text-zinc-400 hover:text-white'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSaveBlog} className="flex flex-col min-h-0 flex-1">
                <div className="px-6 py-5 space-y-5 overflow-y-auto flex-1">
                  {blogFormError && (
                    <div className="p-3 bg-rose-950/60 border border-rose-800 rounded-xl text-rose-300 text-sm">
                      {blogFormError}
                    </div>
                  )}

                  {/* GENERAL */}
                  {blogFormTab === 'general' && (
                    <>
                      <div>
                        <label className={labelCls}>Post title *</label>
                        <input
                          type="text"
                          placeholder="e.g. Red Sea Disruption: Future of Indian Agri Exports"
                          value={blogForm.name}
                          onChange={(e) => {
                            const name = e.target.value;
                            setBlogForm((prev) => ({
                              ...prev,
                              name,
                              slug: slugTouched ? prev.slug : slugify(name),
                            }));
                            setBlogFormError('');
                          }}
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label className={labelCls}>Post description *</label>
                        <textarea
                          rows={3}
                          placeholder="A short summary shown on the blog card and in Google results."
                          value={blogForm.desc}
                          onChange={(e) => {
                            setBlogForm({ ...blogForm, desc: e.target.value });
                            setBlogFormError('');
                          }}
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label className={labelCls}>Post URL</label>
                        <input
                          type="text"
                          placeholder="your-post-url"
                          value={blogForm.slug}
                          onChange={(e) => {
                            setSlugTouched(true);
                            setBlogForm({ ...blogForm, slug: slugify(e.target.value) });
                          }}
                          className={inputCls}
                        />
                        <p className="text-xs text-zinc-500 mt-1.5 break-all">
                          Here's your full URL: <span className="text-zinc-300">{fullUrl}</span>
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className={labelCls}>Post author</label>
                          <input
                            type="text"
                            value={blogForm.author}
                            onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })}
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Post date</label>
                          <input
                            type="date"
                            value={blogForm.date}
                            onChange={(e) => setBlogForm({ ...blogForm, date: e.target.value })}
                            className={`${inputCls} [color-scheme:dark]`}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Read time</label>
                          <input
                            type="text"
                            placeholder="4 min read"
                            value={blogForm.readTime}
                            onChange={(e) => setBlogForm({ ...blogForm, readTime: e.target.value })}
                            className={inputCls}
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {/* CONTENT */}
                  {blogFormTab === 'content' && (
                    <div>
                      <label className={labelCls}>Full article</label>
                      <textarea
                        rows={14}
                        placeholder="Write the full article here. Leave a blank line between paragraphs."
                        value={blogForm.content}
                        onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                        className={`${inputCls} leading-relaxed`}
                      />
                      <p className="text-xs text-zinc-500 mt-1.5">
                        {blogForm.content.trim() ? blogForm.content.trim().split(/\s+/).length : 0} words
                      </p>
                    </div>
                  )}

                  {/* FEATURED IMAGE */}
                  {blogFormTab === 'image' && (
                    <div className="space-y-4">
                      {blogForm.img ? (
                        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900">
                          <img src={blogForm.img} alt="Featured" className="h-full w-full object-cover" />
                          <button
                            type="button"
                            onClick={() => setBlogForm({ ...blogForm, img: '' })}
                            className="absolute top-2 right-2 px-3 py-1.5 rounded-lg bg-black/70 text-white text-xs font-semibold hover:bg-black"
                          >
                            Remove
                          </button>
                        </div>
                      ) : (
                        <label className="w-full aspect-[16/9] rounded-xl border-2 border-dashed border-zinc-700 hover:border-[#f97316] bg-zinc-900/60 flex flex-col items-center justify-center gap-2 cursor-pointer text-zinc-400 hover:text-white transition-colors">
                          <Upload size={26} />
                          <span className="text-sm font-semibold">Click to upload featured image</span>
                          <span className="text-xs text-zinc-500">JPG or PNG, ideally 1200×675 and under 300 KB</span>
                          <input type="file" accept="image/*" onChange={handleImageFileChange} className="hidden" />
                        </label>
                      )}

                      {imageUploading && (
                        <p className="text-sm text-amber-400 font-semibold animate-pulse">Uploading...</p>
                      )}
                      {imageUploadSuccess && !imageUploading && (
                        <p className="text-sm text-emerald-400 font-semibold">✓ {imageUploadSuccess}</p>
                      )}

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        {blogForm.img && (
                          <label className="px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-semibold rounded-xl cursor-pointer flex items-center justify-center gap-2 border border-zinc-700">
                            <Upload size={15} />
                            <span>Replace image</span>
                            <input type="file" accept="image/*" onChange={handleImageFileChange} className="hidden" />
                          </label>
                        )}
                        <input
                          type="url"
                          placeholder="…or paste an image link (https://...)"
                          value={blogForm.img}
                          onChange={(e) => setBlogForm({ ...blogForm, img: e.target.value })}
                          className={`${inputCls} flex-1`}
                        />
                      </div>
                    </div>
                  )}

                  {/* CATEGORIES */}
                  {blogFormTab === 'categories' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelCls}>Language</label>
                        <select
                          value={blogForm.language}
                          onChange={(e) => setBlogForm({ ...blogForm, language: e.target.value })}
                          className={inputCls}
                        >
                          <option value="English">English</option>
                          <option value="Thai">Thai (ไทย)</option>
                          <option value="Arabic">Arabic (العربية)</option>
                          <option value="Russian">Russian (Русский)</option>
                          <option value="Vietnamese">Vietnamese (Tiếng Việt)</option>
                          <option value="Spanish">Spanish (Español)</option>
                          <option value="French">French (Français)</option>
                        </select>
                      </div>
                      <div>
                        <label className={labelCls}>Category</label>
                        <select
                          value={blogForm.category}
                          onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                          className={inputCls}
                        >
                          <option value="International Trade">International Trade</option>
                          <option value="Export Strategy">Export Strategy</option>
                          <option value="Agri Commodities">Agri Commodities</option>
                          <option value="Shipping & Logistics">Shipping &amp; Logistics</option>
                          <option value="Global Geopolitics">Global Geopolitics</option>
                        </select>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between gap-3 px-6 py-4 border-t border-zinc-800">
                  <span className="text-xs text-zinc-500 hidden sm:block">* required</span>
                  <div className="flex items-center gap-3 ml-auto">
                    <button
                      type="button"
                      onClick={() => setBlogModalOpen(false)}
                      className="px-5 py-2.5 text-zinc-400 hover:text-white text-sm font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={imageUploading}
                      className="px-6 py-2.5 bg-[#f97316] hover:bg-[#ea580c] disabled:opacity-50 text-white text-sm font-bold rounded-xl shadow-md"
                    >
                      {editingBlogId ? 'Save changes' : 'Publish'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        );
      })()}

      {/* MODAL: ADD / EDIT MARKET RATE */}
      {rateModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm overflow-y-auto p-3 sm:p-6 flex justify-center items-start sm:items-center"
          onClick={() => setRateModalOpen(false)}
        >
          <div 
            className="bg-zinc-950 w-full max-w-md rounded-2xl border border-zinc-800 shadow-2xl p-6 space-y-4 my-auto max-h-[92dvh] sm:max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h3 className="text-lg font-bold text-white">
                {editingRateId ? 'Edit Rate' : 'Add Commodity Rate'}
              </h3>
              <button
                type="button"
                onClick={() => setRateModalOpen(false)}
                className="w-9 h-9 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center cursor-pointer border border-zinc-700"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveRate} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">
                  Commodity Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Turmeric Finger / Clove"
                  value={rateForm.name}
                  onChange={(e) => setRateForm({ ...rateForm, name: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-lg text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">
                  Price Specification *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. INR 245 /- Per Kg"
                  value={rateForm.price}
                  onChange={(e) => setRateForm({ ...rateForm, price: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-lg text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">
                  Trend Indicator
                </label>
                <select
                  value={rateForm.trendType}
                  onChange={(e) => {
                    const t = e.target.value as any;
                    setRateForm({
                      ...rateForm,
                      trendType: t,
                      trend: t === 'upward' ? 'Upward' : t === 'downward' ? 'Downward' : 'Stable'
                    });
                  }}
                  className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-lg text-sm text-white"
                >
                  <option value="upward">Upward (↗ Price Rising)</option>
                  <option value="stable">Stable (➔ Stable)</option>
                  <option value="downward">Downward (↘ Price Softening)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">
                  Last Updated Date
                </label>
                <input
                  type="text"
                  value={rateForm.lastUpdate}
                  onChange={(e) => setRateForm({ ...rateForm, lastUpdate: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-lg text-sm text-white"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setRateModalOpen(false)}
                  className="px-4 py-2 text-zinc-400 hover:text-white text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold rounded-lg"
                >
                  Save Rate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT PRODUCT */}
      {prodModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm overflow-y-auto p-3 sm:p-6 flex justify-center items-start sm:items-center"
          onClick={() => setProdModalOpen(false)}
        >
          <div 
            className="bg-zinc-950 w-full max-w-md rounded-2xl border border-zinc-800 shadow-2xl p-6 space-y-4 my-auto max-h-[92dvh] sm:max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h3 className="text-lg font-bold text-white">
                {editingProdId ? 'Edit Product' : 'Add Product'}
              </h3>
              <button
                type="button"
                onClick={() => setProdModalOpen(false)}
                className="w-9 h-9 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center cursor-pointer border border-zinc-700"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Organic Chia Seeds - 500 GM"
                  value={prodForm.name}
                  onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-lg text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">
                  Image URL
                </label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={prodForm.image}
                  onChange={(e) => setProdForm({ ...prodForm, image: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-lg text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={prodForm.desc}
                  onChange={(e) => setProdForm({ ...prodForm, desc: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-lg text-sm text-white"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setProdModalOpen(false)}
                  className="px-4 py-2 text-zinc-400 hover:text-white text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold rounded-lg"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

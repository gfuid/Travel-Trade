import React, { useState, useEffect } from 'react';
import './index.css';
import { TopTickerBar } from './components/TopTickerBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsRibbon } from './components/StatsRibbon';
import { ProductsSection } from './components/ProductsSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceAndProcessSection } from './components/ExperienceAndProcessSection';
import { TrustAndTestimonialSection } from './components/TrustAndTestimonialSection';
import { SkillsSection } from './components/SkillsSection';
import { BlogSection } from './components/BlogSection';
import { VideoInsights } from './components/VideoInsights';
import { LeadMagnetSection } from './components/LeadMagnetSection';
import { CrmSection } from './components/CrmSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { StickyLeadBar } from './components/StickyLeadBar';
import { QuoteModal } from './components/QuoteModal';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminLogin } from './components/AdminLogin';
import { ServicesPage } from './pages/ServicesPage';
import { OnlineCoursePage } from './pages/OnlineCoursePage';
import { FreeResourcePage } from './pages/FreeResourcePage';
import { ContactPage } from './pages/ContactPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { BlogListPage } from './pages/BlogListPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { storageService } from './services/storageService';
import { getSupabase } from './services/supabaseClient';
import { useScrollReveal } from './hooks/useScrollReveal';

export function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname.toLowerCase());
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Core Data States
  const [blogs, setBlogs] = useState(storageService.getBlogs());
  const [products, setProducts] = useState(storageService.getProducts());
  const [videos, setVideos] = useState(storageService.getVideos());
  const [prefilledCommodity, setPrefilledCommodity] = useState('');

  // Enable Lenis smooth scroll and scroll-driven GSAP animations
  const { scrollProgress, lenis } = useScrollReveal([currentPath, blogs.length, products.length]);

  // Interactive Lead Modal State
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteCommodity, setQuoteCommodity] = useState('');

  // Sync URL changes and SEO document title
  const syncRouteFromLocation = () => {
    const p = window.location.pathname.toLowerCase();
    const h = window.location.hash.toLowerCase();
    let activeP = p || '/';
    if (h.includes('admin') || p.includes('admin')) {
      activeP = '/admin';
    }
    setCurrentPath(activeP);

    // Update document title for SEO & UX
    if (activeP.includes('admin')) {
      document.title = 'Admin Console | Travel & Trade';
    } else if (activeP === '/services') {
      document.title = 'Trade Services & Global Representation | Athish Ravikanth';
    } else if (activeP === '/online-course') {
      document.title = 'Beginner to Global Export Course | Travel & Trade';
    } else if (activeP === '/free-resource' || activeP === '/free-resources') {
      document.title = 'Free Agri Export Market Snapshots | Travel & Trade';
    } else if (activeP === '/contacts' || activeP === '/contact') {
      document.title = 'Contact Trade Desk | Athish Ravikanth - Travel & Trade';
    } else if (activeP === '/our-story' || activeP === '/about') {
      document.title = 'Founder Story & Mission | Athish Ravikanth - Travel & Trade';
    } else if (activeP.includes('article') || activeP === '/blog') {
      document.title = 'International Trade Research & Market Intelligence | Travel & Trade';
    } else {
      document.title = 'Athish Ravikanth | Travel & Trade - International Trade & Agri Export Specialist';
    }
  };


  useEffect(() => {
    syncRouteFromLocation();
    window.addEventListener('popstate', syncRouteFromLocation);
    window.addEventListener('hashchange', syncRouteFromLocation);
    // Background sync from Supabase Cloud DB
    storageService.fetchBlogsAsync().then((latest) => {
      if (latest && latest.length > 0) {
        setBlogs(latest);
      }
    });

    return () => {
      window.removeEventListener('popstate', syncRouteFromLocation);
      window.removeEventListener('hashchange', syncRouteFromLocation);
    };
  }, []);

  // Admin auth comes from the Supabase Auth session (verified server-side, enforced by RLS).
  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setIsAuthenticated(Boolean(data.session));
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(Boolean(session));
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const refreshAllData = async () => {
    const latest = await storageService.fetchBlogsAsync();
    setBlogs(latest);
    setProducts(storageService.getProducts());
    setVideos(storageService.getVideos());
  };

  const handleNavigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path.toLowerCase());
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    syncRouteFromLocation();
  };

  const handleOpenAdmin = () => {
    handleNavigate('/admin');
  };

  const handleExitAdmin = () => {
    getSupabase()?.auth.signOut();
    handleNavigate('/');
    refreshAllData();
  };

  const scrollTo = (id: string) => {
    if (lenis) {
      lenis.scrollTo(`#${id}`, { offset: -70 });
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleOpenQuoteModal = (commodityName?: string) => {
    setQuoteCommodity(commodityName || '');
    setQuoteModalOpen(true);
  };

  const handleQuoteClick = (commodityName: string) => {
    handleOpenQuoteModal(commodityName);
  };

  // --- ROUTE: ADMIN CONSOLE ---
  if (currentPath.includes('admin')) {
    if (!isAuthenticated) {
      return (
        <AdminLogin
          onSuccess={() => {
            setIsAuthenticated(true);
          }}
          onCancel={handleExitAdmin}
        />
      );
    }

    return (
      <AdminDashboard
        onBackToWebsite={handleExitAdmin}
        onDataChanged={refreshAllData}
      />
    );
  }

  // Helper to render current route body
  const renderCurrentPage = () => {
    const cleanPath = decodeURIComponent(currentPath).toLowerCase().trim();
    const normalized = cleanPath.replace(/^\/+/, '').replace(/\/+$/, '').replace(/[\s_]+/g, '-');

    // 1. Static Pages
    if (normalized === 'services' || normalized.includes('international-trade-consultant')) {
      return <ServicesPage />;
    }
    if (normalized === 'online-course' || normalized.includes('beginner-export-course')) {
      return <OnlineCoursePage />;
    }
    if (normalized === 'free-resource' || normalized === 'free-resources') {
      return <FreeResourcePage />;
    }
    if (normalized === 'contacts' || normalized === 'contact') {
      return <ContactPage />;
    }
    if (normalized === 'our-story' || normalized === 'about') {
      return <OurStoryPage />;
    }

    // 2. Language-Specific Article Listing Pages (Strictly separated)
    if (['thai-article', 'thai-articles', 'thai'].includes(normalized)) {
      return (
        <BlogListPage
          blogs={blogs}
          defaultLanguage="Thai"
          onBlogClick={(slug) => handleNavigate(`/blog/${slug}`)}
          onLanguageSelect={(lang) => handleNavigate(`/${lang.toLowerCase()}-article`)}
        />
      );
    }
    if (['russian-article', 'russian-articles', 'russian'].includes(normalized)) {
      return (
        <BlogListPage
          blogs={blogs}
          defaultLanguage="Russian"
          onBlogClick={(slug) => handleNavigate(`/blog/${slug}`)}
          onLanguageSelect={(lang) => handleNavigate(`/${lang.toLowerCase()}-article`)}
        />
      );
    }
    if (['arabic-article', 'arabic-articles', 'arabic'].includes(normalized)) {
      return (
        <BlogListPage
          blogs={blogs}
          defaultLanguage="Arabic"
          onBlogClick={(slug) => handleNavigate(`/blog/${slug}`)}
          onLanguageSelect={(lang) => handleNavigate(`/${lang.toLowerCase()}-article`)}
        />
      );
    }
    if (['vietnamese-article', 'vietnamese-articles', 'vietnamese'].includes(normalized)) {
      return (
        <BlogListPage
          blogs={blogs}
          defaultLanguage="Vietnamese"
          onBlogClick={(slug) => handleNavigate(`/blog/${slug}`)}
          onLanguageSelect={(lang) => handleNavigate(`/${lang.toLowerCase()}-article`)}
        />
      );
    }
    if (['spanish-article', 'spanish-articles', 'spanish'].includes(normalized)) {
      return (
        <BlogListPage
          blogs={blogs}
          defaultLanguage="Spanish"
          onBlogClick={(slug) => handleNavigate(`/blog/${slug}`)}
          onLanguageSelect={(lang) => handleNavigate(`/${lang.toLowerCase()}-article`)}
        />
      );
    }
    if (['french-article', 'french-articles', 'french'].includes(normalized)) {
      return (
        <BlogListPage
          blogs={blogs}
          defaultLanguage="French"
          onBlogClick={(slug) => handleNavigate(`/blog/${slug}`)}
          onLanguageSelect={(lang) => handleNavigate(`/${lang.toLowerCase()}-article`)}
        />
      );
    }
    if (['english-article', 'english-articles', 'english'].includes(normalized)) {
      return (
        <BlogListPage
          blogs={blogs}
          defaultLanguage="English"
          onBlogClick={(slug) => handleNavigate(`/blog/${slug}`)}
          onLanguageSelect={(lang) => handleNavigate(`/${lang.toLowerCase()}-article`)}
        />
      );
    }
    if (['blog', 'blogs', 'articles', 'up-to-date-articles'].includes(normalized)) {
      return (
        <BlogListPage
          blogs={blogs}
          defaultLanguage="English"
          onBlogClick={(slug) => handleNavigate(`/blog/${slug}`)}
          onLanguageSelect={(lang) => handleNavigate(`/${lang.toLowerCase()}-article`)}
        />
      );
    }

    // Helper to find a blog by slug (supporting hyphens, spaces, decoded URIs)
    const findBlogBySlug = (raw: string) => {
      if (!raw) return null;
      const clean = decodeURIComponent(raw).trim().toLowerCase();
      const dashed = clean.replace(/[\s_]+/g, '-');
      return (
        blogs.find((b) => b.slug.toLowerCase() === clean || b.slug.toLowerCase() === dashed) ||
        blogs.find((b) => b.id.toLowerCase() === clean) ||
        blogs.find((b) => b.name.toLowerCase() === clean) ||
        null
      );
    };

    // 3. Individual Article Page (/blog/:slug or /article/:slug)
    if (normalized.startsWith('blog/') || normalized.startsWith('article/')) {
      const rawSlug = normalized.replace(/^(blog|article)\//, '');
      const matched = findBlogBySlug(rawSlug);
      if (matched) {
        return (
          <BlogDetailPage
            blog={matched}
            allBlogs={blogs}
            onBack={() => handleNavigate('/blog')}
            onNavigateBlog={(slug) => handleNavigate(`/blog/${slug}`)}
            onConsultationClick={() => handleNavigate('/contacts')}
          />
        );
      }
    }

    // 4. Direct slug matching from live URLs (e.g. /no-water-no-biryani-pakistans-rice-dreams-dry-up)
    if (normalized) {
      const directMatch = findBlogBySlug(normalized);
      if (directMatch) {
        return (
          <BlogDetailPage
            blog={directMatch}
            allBlogs={blogs}
            onBack={() => handleNavigate('/blog')}
            onNavigateBlog={(slug) => handleNavigate(`/blog/${slug}`)}
            onConsultationClick={() => handleNavigate('/contacts')}
          />
        );
      }
    }

    // 9. Default: Homepage (Athish Ravikanth • Travel & Trade)
    return (
      <main>
        {/* 1. Hero Section */}
        <Hero
          onAboutClick={() => handleNavigate('/our-story')}
          onOpenQuoteModal={handleOpenQuoteModal}
        />

        {/* 2. Key Export Metrics Ribbon */}
        <StatsRibbon />

        {/* 3. About Athish Ravikanth Section */}
        <AboutSection onConsultationClick={() => handleOpenQuoteModal('Consultation with Athish')} />

        {/* 4. Trade Expertise & Capabilities */}
        <SkillsSection />

        {/* 5. Selected Trade Engagements & Commodities */}
        <ProductsSection
          products={products}
          onOrderInquiry={handleQuoteClick}
        />

        {/* 6. Trade Experience & 5-Step Export Journey */}
        <ExperienceAndProcessSection />

        {/* 7. Verified Trade Credentials & Importer Testimonials */}
        <TrustAndTestimonialSection />

        {/* 8. Published Trade Research & Market Intelligence */}
        <BlogSection
          blogs={blogs}
          onBlogClick={(slug) => handleNavigate(`/blog/${slug}`)}
        />

        {/* 9. YouTube Video Insights & Ground Reality */}
        <VideoInsights
          videos={videos}
          onConsultationClick={() => handleOpenQuoteModal('Video Consultation')}
        />

        {/* 10. Export Playbook Lead Magnet */}
        <LeadMagnetSection />

        {/* 10b. Travel-Trade CRM */}
        <CrmSection />

        {/* 11. Direct Trade Desk RFQ & Sourcing Form */}
        <ContactSection
          prefilledCommodity={prefilledCommodity}
          onOpenQuoteModal={handleOpenQuoteModal}
        />
      </main>
    );
  };

  // --- PUBLIC LAYOUT ---
  return (
    <div className="min-h-screen bg-white text-[#18191b] flex flex-col font-['DM_Sans',sans-serif]">
      {/* 0. Top Reading Scroll Progress Bar */}
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})`, width: '100%' }}
      />
      
      {/* 1. Clean Header & Navigation */}
      <Navbar
        currentPath={currentPath}
        onNavigate={handleNavigate}
        isAdmin={false}
        onToggleAdmin={handleOpenAdmin}
        onOpenQuoteModal={handleOpenQuoteModal}
      />

      {/* 3. Dynamic Page Body */}
      <div className="flex-1 pb-16 md:pb-0">
        {renderCurrentPage()}
      </div>

      {/* 4. Footer with Brand Identity, Directory & Social Channels */}
      <Footer
        onNavClick={handleNavigate}
        onOpenAdmin={handleOpenAdmin}
        onOpenQuoteModal={handleOpenQuoteModal}
      />

      {/* 5. Floating WhatsApp Chat Widget with Online Badge */}
      <WhatsAppWidget />

      {/* 6. Mobile Sticky Bottom Lead Dock */}
      <StickyLeadBar onOpenQuoteModal={() => handleOpenQuoteModal()} />

      {/* 7. Universal Interactive Quote / RFQ Modal */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        defaultCommodity={quoteCommodity}
      />

    </div>
  );
}

export default App;



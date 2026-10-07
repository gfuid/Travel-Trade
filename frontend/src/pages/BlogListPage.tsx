import React, { useState } from 'react';
import { Search, Calendar, Clock, User, ArrowUpRight, X, Globe2, Share2, Link2, Check, ExternalLink } from 'lucide-react';
import { BlogItem, SITE_INFO } from '../data/initialData';

interface BlogListPageProps {
  blogs: BlogItem[];
  defaultLanguage?: string;
  onBlogClick?: (slug: string) => void;
  onLanguageSelect?: (lang: string) => void;
}

const languageMetadata: Record<string, { label: string; native: string; flag: string; desc: string }> = {
  English: { label: 'English Articles', native: 'English', flag: '🇬🇧', desc: 'Original trade strategy, incoterms breakdown, supply chain risk management, and agri-commodity reports by Athish Ravikanth.' },
  Thai: { label: 'Thai Articles', native: 'บทความภาษาไทย', flag: '🇹🇭', desc: 'บทความการค้าและกลยุทธ์การส่งออกสินค้าเกษตรสู่ตลาดโลก โดย Athish Ravikanth สำหรับผู้ประกอบการไทย' },
  Vietnamese: { label: 'Vietnamese Articles', native: 'Bài viết tiếng Việt', flag: '🇻🇳', desc: 'Phân tích thương mại quốc tế, xuất khẩu nông sảnและ chiến lược tiếp cận thị trường toàn cầu dành cho doanh nghiệp Việt Nam.' },
  Spanish: { label: 'Spanish Articles', native: 'Artículos en español', flag: '🇪🇸', desc: 'Estrategias de comercio exterior, contratos de exportación y análisis geopolítico para exportadores de habla hispana.' },
  French: { label: 'French Articles', native: 'Articles en français', flag: '🇫🇷', desc: 'Analyses du commerce international, logistique maritime et intelligence de marché pour les acteurs francophones.' },
  Russian: { label: 'Russian Articles', native: 'Статьи на русском', flag: '🇷🇺', desc: 'Аналитика международной торговли, морских грузоперевозок и агропромышленного комплекса от Атиша Равиканта.' },
  Arabic: { label: 'Arabic Articles', native: 'المقالات العربية', flag: '🇦🇪', desc: 'تحليلات التجارة الدولية واستراتيجيات تصدير السلع الزراعية وسلاسل الإمداد للأسواق العربية والخليجية.' }
};

export const BlogListPage: React.FC<BlogListPageProps> = ({
  blogs,
  defaultLanguage = 'English',
  onBlogClick,
  onLanguageSelect
}) => {
  const [selectedLang, setSelectedLang] = useState<string>(defaultLanguage);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(12);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  // Sync if prop changes
  React.useEffect(() => {
    setSelectedLang(defaultLanguage);
    setVisibleCount(12);
  }, [defaultLanguage]);

  const handleCopyUrl = (blog: BlogItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const blogUrl = blog.url || `${window.location.origin}/blog/${blog.slug}`;
    navigator.clipboard.writeText(blogUrl).then(() => {
      setCopiedSlug(blog.slug);
      setTimeout(() => setCopiedSlug(null), 2500);
    });
  };

  const openArticle = (blog: BlogItem) => {
    if (onBlogClick) {
      onBlogClick(blog.slug);
    } else {
      window.history.pushState({}, '', `/blog/${blog.slug}`);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  const categories = ['All', 'Agri Commodities', 'Shipping & Logistics', 'Export Strategy', 'Global Geopolitics', 'International Trade'];

  // Strict separation by selected language
  const filteredBlogs = blogs.filter((blog) => {
    const matchesLang =
      (blog.language && blog.language.toLowerCase() === selectedLang.toLowerCase()) ||
      (!blog.language && selectedLang.toLowerCase() === 'english');

    const matchesCategory =
      selectedCategory === 'All' || blog.category === selectedCategory;

    const matchesSearch =
      blog.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (blog.category && blog.category.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesLang && matchesCategory && matchesSearch;
  });

  const langInfo = languageMetadata[selectedLang] || languageMetadata['English'];

  // Count articles per language for the badges
  const getLanguageCount = (langKey: string) => {
    return blogs.filter(
      (b) =>
        (b.language && b.language.toLowerCase() === langKey.toLowerCase()) ||
        (!b.language && langKey === 'English')
    ).length;
  };

  return (
    <div className="bg-white min-h-screen font-['DM_Sans']">
      
      {/* Header Banner */}
      <section className="pt-20 pb-12 bg-zinc-50 border-b border-zinc-200/80 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-4" data-reveal="fade-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-zinc-200 text-xs font-bold uppercase tracking-wider text-zinc-700 shadow-2xs">
            <span>{langInfo.flag}</span>
            <span>{langInfo.native}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1d1e20] tracking-tight font-['Poppins']">
            {langInfo.label}
          </h1>

          <p className="text-sm sm:text-base text-zinc-600 max-w-2xl mx-auto leading-relaxed">
            {langInfo.desc}
          </p>

          {/* Language Selector Tabs */}
          <div className="pt-5 flex flex-wrap items-center justify-center gap-2">
            {Object.keys(languageMetadata).map((langKey) => {
              const item = languageMetadata[langKey];
              const isSelected = selectedLang.toLowerCase() === langKey.toLowerCase();
              const count = getLanguageCount(langKey);
              return (
                <button
                  key={langKey}
                  onClick={() => {
                    setSelectedLang(langKey);
                    setVisibleCount(12);
                    if (onLanguageSelect) onLanguageSelect(langKey);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-2xs ${
                    isSelected
                      ? 'bg-[#18181a] text-white shadow-md scale-102'
                      : 'bg-white text-zinc-700 hover:bg-zinc-100 border border-zinc-200'
                  }`}
                >
                  <span>{item.flag}</span>
                  <span>{langKey}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-zinc-100 text-zinc-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-12">
        
        {/* Search & Categories Bar */}
        <div className="mb-10 space-y-6">
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
            <input
              type="text"
              placeholder={`Search across ${filteredBlogs.length} articles in this view...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-zinc-50 border border-zinc-300 rounded-xl text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#f97316] transition-all shadow-2xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-zinc-400 hover:text-zinc-700 bg-zinc-200 hover:bg-zinc-300 rounded-full w-5 h-5 flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#18191b] text-white shadow-xs'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="text-center text-xs text-zinc-500">
            Showing <strong className="text-zinc-800">{Math.min(visibleCount, filteredBlogs.length)}</strong> of <strong className="text-zinc-800">{filteredBlogs.length}</strong> articles
          </div>
        </div>

        {/* Articles Grid */}
        {filteredBlogs.length === 0 ? (
          <div className="text-center py-20 text-zinc-500">
            <p className="text-base font-semibold">No articles match your current search and filters.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedLang('All');
              }}
              className="mt-4 px-5 py-2 bg-[#18181a] text-white text-xs font-bold uppercase rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-reveal-group>
            {filteredBlogs.slice(0, visibleCount).map((blog) => (
              <article
                key={blog.id}
                data-reveal-item
                onClick={() => openArticle(blog)}
                className="group bg-white rounded-2xl border border-zinc-200/90 overflow-hidden shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="relative h-52 w-full overflow-hidden bg-zinc-100">
                    <img
                      src={blog.img}
                      alt={blog.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          'https://images.unsplash.com/photo-1589924086389-f14f1ddf64b1?auto=format&fit=crop&w=600&q=80';
                      }}
                    />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-bold text-[#1d1e20] shadow-xs flex items-center gap-1">
                      <Clock size={12} className="text-[#ff9d72]" />
                      <span>{blog.readTime || '4 min read'}</span>
                    </div>

                    {blog.category && (
                      <div className="absolute bottom-3 left-3 bg-[#0c1510]/80 backdrop-blur-md text-white text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded">
                        {blog.category}
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#727586] mb-2.5">
                      <span className="flex items-center gap-1">
                        <Calendar size={13} />
                        {blog.date?.slice(0, 10) || 'Recent'}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 font-medium text-zinc-600">
                        <User size={13} />
                        {blog.author}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#1d1e20] group-hover:text-[#f97316] transition-colors line-clamp-2 leading-snug font-['Poppins']">
                      {blog.name}
                    </h3>

                    <p className="text-sm text-[#727586] mt-2.5 line-clamp-3 leading-relaxed">
                      {blog.desc}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-3 border-t border-zinc-100 flex items-center justify-between text-xs font-bold">
                  <div className="flex items-center gap-1.5 text-[#f97316] group-hover:text-[#ea580c] group-hover:underline">
                    <span>READ ARTICLE</span>
                    <ArrowUpRight size={15} />
                  </div>
                  <button
                    type="button"
                    onClick={(e) => handleCopyUrl(blog, e)}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-50 hover:bg-zinc-100 text-zinc-600 hover:text-black border border-zinc-200 transition-colors cursor-pointer"
                    title="Copy article link"
                  >
                    {copiedSlug === blog.slug ? (
                      <>
                        <Check size={12} className="text-emerald-600" />
                        <span className="text-[11px] text-emerald-600 font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Link2 size={12} />
                        <span className="text-[11px] font-medium">Copy Link</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Load More Button */}
        {visibleCount < filteredBlogs.length && (
          <div className="text-center mt-12">
            <button
              onClick={() => setVisibleCount((prev) => Math.min(prev + 12, filteredBlogs.length))}
              className="px-8 py-3.5 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md hover:shadow-lg active:scale-98 cursor-pointer"
            >
              Load More Articles ({filteredBlogs.length - visibleCount} remaining)
            </button>
          </div>
        )}

      </section>

    </div>
  );
};

import React, { useState } from 'react';
import { Search, Calendar, Clock, User, ArrowUpRight, Link2, Check } from 'lucide-react';
import { BlogItem } from '../data/initialData';

interface BlogSectionProps {
  blogs: BlogItem[];
  selectedLanguageFilter?: string;
  onBlogClick?: (slug: string) => void;
  onLanguageFilterChange?: (lang: string) => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({
  blogs,
  selectedLanguageFilter = 'English',
  onBlogClick
}) => {
  const [showFullGrid, setShowFullGrid] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const [visibleCount, setVisibleCount] = useState(12);
  const [selectedCategory, setSelectedCategory] = useState('All');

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

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      blog.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (blog.category && blog.category.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory === 'All' || blog.category === selectedCategory;

    const matchesLang =
      selectedLanguageFilter === 'All' ||
      (blog.language && blog.language.toLowerCase() === selectedLanguageFilter.toLowerCase()) ||
      (!blog.language && selectedLanguageFilter.toLowerCase() === 'english');

    return matchesSearch && matchesCategory && matchesLang;
  });

  return (
    <section id="blog-section" className="bg-white py-16 md:py-24 border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-10" data-reveal="fade-up">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-50 text-[#f97316] text-xs font-bold uppercase tracking-wider mb-2.5 border border-orange-200">
            <span>GLOBAL TRADE INTELLIGENCE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-950 tracking-tight font-['Poppins']">
            Latest Research &amp; Export Insights
          </h2>
        </div>

        {/* Text and "Our Blog" Button Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-10 border-b border-zinc-200" data-reveal="fade-up">
          <p className="text-sm sm:text-base text-zinc-600 max-w-2xl text-center sm:text-left leading-relaxed">
            Delve into empirical facts, dispel export myths, and analyze trade policy shifts. Access research published across 7 international languages.
          </p>

          <button
            onClick={() => {
              setShowFullGrid(!showFullGrid);
              if (!showFullGrid) setVisibleCount(12);
            }}
            className="px-6 py-3 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold uppercase tracking-wider transition-all shrink-0 rounded-xl shadow-md hover:-translate-y-0.5 active:scale-95 cursor-pointer"
          >
            {showFullGrid ? 'Show Featured Only' : `Explore All ${blogs.length} Articles`}
          </button>
        </div>

        {/* Search & Categories Bar */}
        <div className="pt-10">
          {showFullGrid && (
            <div className="mb-10 space-y-6">
              {/* Search Bar */}
              <div className="max-w-xl mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                <input
                  type="text"
                  placeholder={`Search across ${blogs.length} articles by keyword, commodity or topic...`}
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setVisibleCount(12);
                  }}
                  className="w-full pl-11 pr-4 py-3 bg-zinc-50 border border-zinc-300 rounded-xl text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#f97316] transition-all shadow-xs"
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

              {/* Category Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setVisibleCount(12);
                    }}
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
                Found <span className="font-bold text-zinc-800">{filteredBlogs.length}</span> articles
              </div>
            </div>
          )}

          {/* Grid of Articles */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-reveal-group>
            {(showFullGrid ? filteredBlogs.slice(0, visibleCount) : filteredBlogs.slice(0, 3)).map((blog) => (
              <article
                key={blog.id}
                data-reveal-item
                onClick={() => openArticle(blog)}
                className="group bg-white rounded-2xl border border-zinc-200/90 overflow-hidden shadow-2xs hover:shadow-xl hover:border-orange-300 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="relative h-56 w-full overflow-hidden bg-zinc-100">
                    <img
                      src={blog.img}
                      alt={blog.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          'https://images.unsplash.com/photo-1589924086389-f14f1ddf64b1?auto=format&fit=crop&w=600&q=80';
                      }}
                    />
                    <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-bold text-zinc-900 shadow-xs flex items-center gap-1 border border-zinc-200">
                      <Clock size={12} className="text-[#f97316]" />
                      <span>{blog.readTime || '4 min read'}</span>
                    </div>

                    {blog.category && (
                      <div className="absolute bottom-3 left-3 bg-[#18191b]/90 backdrop-blur-md text-white text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md">
                        {blog.category}
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-zinc-400 mb-2.5">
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

                    <h3 className="text-lg font-bold text-zinc-950 group-hover:text-[#f97316] transition-colors line-clamp-2 leading-snug font-['Poppins']">
                      {blog.name}
                    </h3>

                    <p className="text-sm text-zinc-500 mt-2.5 line-clamp-3 leading-relaxed">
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

          {/* Load More Button for Full Grid */}
          {showFullGrid && visibleCount < filteredBlogs.length && (
            <div className="text-center mt-12">
              <button
                onClick={() => setVisibleCount((prev) => Math.min(prev + 12, filteredBlogs.length))}
                className="px-8 py-3.5 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md hover:shadow-lg active:scale-98 cursor-pointer"
              >
                Load More Articles ({filteredBlogs.length - visibleCount} remaining)
              </button>
            </div>
          )}

          {!showFullGrid && (
            <div className="text-center mt-10">
              <button
                onClick={() => {
                  setShowFullGrid(true);
                  setVisibleCount(12);
                }}
                className="text-xs font-bold uppercase tracking-wider text-[#f97316] hover:text-[#ea580c] hover:underline underline-offset-4 flex items-center gap-1 mx-auto cursor-pointer"
              >
                <span>View all {blogs.length} articles across 7 languages</span>
                <span>&rarr;</span>
              </button>
            </div>
          )}
        </div>

      </div>

    </section>
  );
};

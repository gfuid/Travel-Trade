import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Share2,
  Link2,
  Check,
  MessageCircle,
  ArrowUpRight
} from 'lucide-react';
import { BlogItem, SITE_INFO } from '../data/initialData';

interface BlogDetailPageProps {
  blog: BlogItem;
  allBlogs: BlogItem[];
  onBack: () => void;
  onNavigateBlog: (slug: string) => void;
  onConsultationClick?: () => void;
}

export const BlogDetailPage: React.FC<BlogDetailPageProps> = ({
  blog,
  allBlogs,
  onBack,
  onNavigateBlog,
  onConsultationClick
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = `${blog.name} | Travel & Trade`;
  }, [blog]);

  const blogUrl = blog.url || `${window.location.origin}/blog/${blog.slug}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(blogUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(`Read "${blog.name}": ${blogUrl}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  // Strictly filter related blogs to the SAME LANGUAGE ONLY
  const currentLang = (blog.language || 'English').toLowerCase();
  const sameLanguageBlogs = allBlogs.filter(
    (b) =>
      b.id !== blog.id &&
      b.slug !== blog.slug &&
      (b.language || 'English').toLowerCase() === currentLang
  );

  // Pick 3 from same category if possible, otherwise from same language
  const categoryRelated = sameLanguageBlogs.filter(
    (b) => blog.category && b.category === blog.category
  );
  const relatedBlogs =
    categoryRelated.length >= 3
      ? categoryRelated.slice(0, 3)
      : [
          ...categoryRelated,
          ...sameLanguageBlogs.filter((b) => !categoryRelated.some((r) => r.id === b.id))
        ].slice(0, 3);

  // Extract hashtags from content if present at the end
  let mainContent = blog.content || '';
  let hashtags: string[] = [];
  const hashtagMatch = mainContent.match(/(#[A-Za-z0-9_]+(\s*,\s*#[A-Za-z0-9_]+)*)$/);
  if (hashtagMatch) {
    hashtags = hashtagMatch[0].split(',').map((h) => h.trim());
    mainContent = mainContent.slice(0, hashtagMatch.index).trim();
  }

  return (
    <div className="bg-white min-h-screen text-[#18181a] font-['DM_Sans'] antialiased">
      {/* Top Simple Return Link */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 flex items-center justify-between text-xs text-zinc-500">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 font-medium text-zinc-600 hover:text-black transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Articles</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={handleCopyLink}
            className="hover:text-black flex items-center gap-1 transition-colors"
            title="Copy link"
          >
            {copied ? (
              <span className="text-emerald-600 font-bold flex items-center gap-1">
                <Check size={12} /> Copied!
              </span>
            ) : (
              <>
                <Link2 size={12} />
                <span>Copy Link</span>
              </>
            )}
          </button>
          <span>•</span>
          <button
            onClick={handleWhatsAppShare}
            className="hover:text-emerald-600 flex items-center gap-1 transition-colors"
            title="Share on WhatsApp"
          >
            <MessageCircle size={12} />
            <span>WhatsApp</span>
          </button>
        </div>
      </div>

      {/* Main Editorial Article matching Screenshots 1-4 */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* 1. Centered Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-center text-[#18181a] tracking-tight leading-[1.22] font-['Poppins'] max-w-3xl mx-auto mb-4">
          {blog.name}
        </h1>

        {/* 2. Centered Subtitle / Summary */}
        {blog.desc && blog.desc !== blog.name && (
          <p className="text-center text-zinc-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-5 font-normal">
            {blog.desc}
          </p>
        )}

        {/* 3. Centered Author & Metadata Line */}
        <div className="text-center text-xs sm:text-sm text-zinc-500 mb-8 sm:mb-10 space-y-0.5">
          <div className="font-semibold text-zinc-800">{blog.author || 'Athish Ravikanth'}</div>
          <div>
            {blog.date?.slice(0, 10)} · {blog.readTime || '2 min read'}
          </div>
        </div>

        {/* 4. Featured Hero Image */}
        <div className="max-w-3xl mx-auto rounded-xl overflow-hidden mb-12 sm:mb-14 shadow-xs border border-zinc-100">
          <img
            src={blog.img}
            alt={blog.name}
            className="w-full h-auto object-cover max-h-[520px]"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                'https://images.unsplash.com/photo-1589924086389-f14f1ddf64b1?auto=format&fit=crop&w=1200&q=80';
            }}
          />
        </div>

        {/* 5. Article Body Content */}
        <div className="max-w-3xl mx-auto text-[17px] sm:text-[18px] text-zinc-800 leading-[1.8] space-y-6 font-normal">
          {mainContent ? (
            mainContent.split('\n\n').map((paragraph, idx) => {
              const trimmed = paragraph.trim();
              if (!trimmed) return null;

              // Check for Headings with emojis or short title style (Screenshots 2 & 3)
              const hasEmoji = /[\u{1F300}-\u{1F9FF}]/u.test(trimmed);
              const isHeading =
                (hasEmoji && trimmed.length < 120) ||
                (trimmed.length < 90 &&
                  !trimmed.endsWith('.') &&
                  !trimmed.endsWith(',') &&
                  !trimmed.endsWith('?') &&
                  !trimmed.endsWith('!') &&
                  !trimmed.startsWith('•') &&
                  !trimmed.startsWith('-'));

              if (isHeading) {
                return (
                  <h2
                    key={idx}
                    className="text-2xl sm:text-[28px] font-bold text-[#18181a] font-['Poppins'] pt-6 pb-2 leading-snug tracking-tight"
                  >
                    {trimmed}
                  </h2>
                );
              }

              // Check for Bullet points (Screenshot 2 & 3)
              if (trimmed.startsWith('•') || trimmed.startsWith('-')) {
                return (
                  <div key={idx} className="flex items-start gap-2.5 my-2 pl-2">
                    <span className="text-zinc-900 font-bold shrink-0 mt-0.5">•</span>
                    <span className="leading-relaxed">
                      {trimmed.replace(/^[•\-]\s*/, '')}
                    </span>
                  </div>
                );
              }

              // Standard Paragraph
              return (
                <p key={idx} className="leading-relaxed">
                  {trimmed}
                </p>
              );
            })
          ) : (
            <p className="leading-relaxed">
              {blog.desc}
            </p>
          )}

          {/* Hashtags at bottom (Screenshot 4) */}
          {hashtags.length > 0 && (
            <div className="pt-8 text-xs text-zinc-400 font-normal leading-relaxed border-t border-zinc-100 mt-12 flex flex-wrap gap-2">
              {hashtags.map((tag, i) => (
                <span key={i} className="hover:text-zinc-600 transition-colors">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Share & Feedback Bar */}
        <div className="max-w-3xl mx-auto mt-14 pt-6 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={onBack}
            className="text-xs sm:text-sm font-bold text-[#f97316] hover:text-[#ea580c] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Back to {blog.language || 'English'} Articles</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={handleCopyLink}
              className="px-3 py-1.5 rounded-lg border border-zinc-200 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {copied ? <Check size={13} className="text-emerald-600" /> : <Link2 size={13} />}
              <span>{copied ? 'Copied' : 'Copy Article Link'}</span>
            </button>
            <button
              onClick={handleWhatsAppShare}
              className="px-3.5 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
            >
              <MessageCircle size={13} />
              <span>Share on WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Lead Generation Callout inside Article */}
        <div className="max-w-3xl mx-auto mt-12 p-8 rounded-2xl bg-[#18191b] text-white border border-zinc-800 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#f97316]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-md">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#f97316]">
                Trade Execution Advisory
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-['Poppins']">
                Need Mandi Sourcing or Export Compliance Support?
              </h3>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Connect directly with Athish Ravikanth. We assist global importers and Indian producers with container contracts, phytosanitary clearance, and forward currency hedging.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <button
                onClick={() => {
                  if (onConsultationClick) {
                    onConsultationClick();
                  } else {
                    window.location.href = '/contacts';
                  }
                }}
                className="px-5 py-3 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-all whitespace-nowrap cursor-pointer"
              >
                Inquire With Trade Desk
              </button>
              <a
                href={`https://api.whatsapp.com/send?phone=${SITE_INFO.whatsappNumber}&text=${encodeURIComponent(`Hi Athish, I just read "${blog.name}" and would like to consult on commodity export.`)}`}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md whitespace-nowrap cursor-pointer"
              >
                <MessageCircle size={15} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Related Articles in Same Language */}
        {relatedBlogs.length > 0 && (
          <div className="max-w-3xl mx-auto mt-16 pt-10 border-t border-zinc-200" data-reveal="fade-up">
            <h3 className="text-xl font-bold text-[#18181a] font-['Poppins'] mb-6">
              More {blog.language || 'English'} Articles
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6" data-reveal-group>
              {relatedBlogs.map((item) => (
                <div
                  key={item.id}
                  data-reveal-item
                  onClick={() => onNavigateBlog(item.slug)}
                  className="group bg-white rounded-xl border border-zinc-200/90 overflow-hidden shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="h-36 w-full overflow-hidden bg-zinc-100">
                      <img
                        src={item.img}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            'https://images.unsplash.com/photo-1589924086389-f14f1ddf64b1?auto=format&fit=crop&w=600&q=80';
                        }}
                      />
                    </div>
                    <div className="p-4">
                      <div className="text-[11px] text-zinc-500 mb-1">
                        {item.date?.slice(0, 10)}
                      </div>
                      <h4 className="text-sm font-bold text-zinc-900 group-hover:text-[#f97316] line-clamp-2 leading-snug">
                        {item.name}
                      </h4>
                    </div>
                  </div>
                  <div className="px-4 pb-4 pt-1 flex items-center justify-between text-xs font-bold text-[#f97316]">
                    <span>Read</span>
                    <ArrowUpRight size={13} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
};

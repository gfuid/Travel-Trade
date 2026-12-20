import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown, ExternalLink } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  isAdmin: boolean;
  onToggleAdmin: () => void;
  onOpenQuoteModal?: (commodity?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  onOpenQuoteModal
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileBlogOpen, setMobileBlogOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLinkClick = (path: string) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  const blogLanguages = [
    { name: 'English Article', path: '/blog' },
    { name: 'Thai Article', path: '/thai-article' },
    { name: 'Arabic Article', path: '/arabic-article' },
    { name: 'Russian Article', path: '/russian-article' },
    { name: 'Vietnamese Article', path: '/vietnamese-article' },
    { name: 'Spanish Article', path: '/spanish-article' },
    { name: 'French Article', path: '/french-article' }
  ];

  const p = currentPath.toLowerCase();
  const isAboutActive = p.includes('our-story') || p.includes('about');
  const isBlogActive = p.includes('article') || p.includes('blog');
  const isServicesActive = p.includes('services');
  const isCourseActive = p.includes('online-course') || p.includes('course');
  const isResourceActive = p.includes('free-resource');
  const isContactsActive = p.includes('contacts') || p.includes('contact');

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-100 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div
        ref={dropdownRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6"
      >
        {/* Brand Logo with Official Icon Mark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="cursor-pointer shrink-0"
        >
          <BrandLogo size="md" />
        </a>

        {/* Desktop Navigation Links (EXACT 6 SECTIONS) */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-[15px] font-medium text-[#c05646]">
          {/* 1. About Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('about')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={openDropdown === 'about'}
              onClick={() => setOpenDropdown('about')}
              className={`flex items-center gap-1.5 py-2 transition-colors cursor-pointer whitespace-nowrap hover:text-[#a83f30] ${
                isAboutActive ? 'font-bold text-[#a83f30]' : 'text-[#c05646]'
              }`}
            >
              <span>About</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${
                  openDropdown === 'about' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'about' && (
              <div className="absolute top-full left-0 pt-1 w-44 z-50 animate-fade-in-up">
                <div className="bg-white rounded-xl shadow-lg border border-zinc-100 py-1.5 overflow-hidden">
                  <button
                    onClick={() => handleLinkClick('/our-story')}
                    className="w-full text-left px-4 py-2 text-sm text-zinc-700 hover:bg-orange-50 hover:text-[#c05646] transition-colors cursor-pointer font-medium"
                  >
                    Our story
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 2. Blog Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('blog')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={openDropdown === 'blog'}
              onClick={() => setOpenDropdown('blog')}
              className={`flex items-center gap-1.5 py-2 transition-colors cursor-pointer whitespace-nowrap hover:text-[#a83f30] ${
                isBlogActive ? 'font-bold text-[#a83f30]' : 'text-[#c05646]'
              }`}
            >
              <span>Blog</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${
                  openDropdown === 'blog' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'blog' && (
              <div className="absolute top-full left-0 pt-1 w-52 z-50 animate-fade-in-up">
                <div className="bg-white rounded-xl shadow-lg border border-zinc-100 py-1.5 overflow-hidden">
                  {blogLanguages.map((lang) => (
                    <button
                      key={lang.name}
                      onClick={() => handleLinkClick(lang.path)}
                      className="w-full text-left px-4 py-2 text-sm text-zinc-700 hover:bg-orange-50 hover:text-[#c05646] transition-colors cursor-pointer font-medium flex items-center justify-between"
                    >
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 3. Services */}
          <button
            onClick={() => handleLinkClick('/services')}
            className={`py-2 transition-colors cursor-pointer whitespace-nowrap hover:text-[#a83f30] ${
              isServicesActive ? 'font-bold text-[#a83f30]' : 'text-[#c05646]'
            }`}
          >
            Services
          </button>

          {/* 4. Online Course */}
          <button
            onClick={() => handleLinkClick('/online-course')}
            className={`py-2 transition-colors cursor-pointer whitespace-nowrap hover:text-[#a83f30] ${
              isCourseActive ? 'font-bold text-[#a83f30]' : 'text-[#c05646]'
            }`}
          >
            Online Course
          </button>

          {/* 5. Free Resource */}
          <button
            onClick={() => handleLinkClick('/free-resource')}
            className={`py-2 transition-colors cursor-pointer whitespace-nowrap hover:text-[#a83f30] ${
              isResourceActive ? 'font-bold text-[#a83f30]' : 'text-[#c05646]'
            }`}
          >
            Free Resource
          </button>

          {/* 6. Contacts */}
          <button
            onClick={() => handleLinkClick('/contacts')}
            className={`py-2 transition-colors cursor-pointer whitespace-nowrap hover:text-[#a83f30] ${
              isContactsActive ? 'font-bold text-[#a83f30]' : 'text-[#c05646]'
            }`}
          >
            Contacts
          </button>

          {/* 7. CRM (external) */}
          <a
            href="https://crm.travel-trade.co.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 py-2 transition-colors whitespace-nowrap text-[#c05646] hover:text-[#a83f30]"
          >
            <span>CRM</span>
            <ExternalLink size={13} />
          </a>
        </nav>

        {/* Right CTA: "Inquire / Book Consultation" */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <button
            onClick={() => {
              if (onOpenQuoteModal) onOpenQuoteModal('General Consultation');
              else onNavigate('/contacts');
            }}
            className="px-5 py-2.5 rounded-full bg-[#18191b] hover:bg-black text-white text-xs font-semibold tracking-wide transition-all duration-200 shadow-sm hover:shadow active:scale-95 flex items-center gap-2 group cursor-pointer whitespace-nowrap"
          >
            <span>Consultation</span>
            <span className="text-[#f97316] group-hover:translate-x-0.5 transition-transform duration-200">&rarr;</span>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={() => {
              if (onOpenQuoteModal) onOpenQuoteModal();
              else onNavigate('/contacts');
            }}
            className="px-3.5 py-1.5 rounded-full bg-[#18191b] text-white text-xs font-bold"
          >
            Inquire &rarr;
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-zinc-800 hover:bg-zinc-100 rounded-lg transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-zinc-200 px-6 py-5 space-y-3 font-semibold text-zinc-800 animate-in slide-in-from-top duration-200 shadow-xl text-left">
          {/* About Mobile Accordion */}
          <div>
            <button
              onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
              className="flex items-center justify-between w-full py-2 border-b border-zinc-100 text-sm font-semibold text-[#c05646] cursor-pointer"
            >
              <span>About</span>
              <ChevronDown
                size={16}
                className={`transition-transform ${mobileAboutOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileAboutOpen && (
              <div className="pl-4 py-1.5 space-y-1.5 border-b border-zinc-100">
                <button
                  onClick={() => handleLinkClick('/our-story')}
                  className="block text-sm text-zinc-600 hover:text-[#c05646] py-1 cursor-pointer"
                >
                  Our story
                </button>
              </div>
            )}
          </div>

          {/* Blog Mobile Accordion */}
          <div>
            <button
              onClick={() => setMobileBlogOpen(!mobileBlogOpen)}
              className="flex items-center justify-between w-full py-2 border-b border-zinc-100 text-sm font-semibold text-[#c05646] cursor-pointer"
            >
              <span>Blog</span>
              <ChevronDown
                size={16}
                className={`transition-transform ${mobileBlogOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileBlogOpen && (
              <div className="pl-4 py-1.5 space-y-1.5 border-b border-zinc-100">
                {blogLanguages.map((lang) => (
                  <button
                    key={lang.name}
                    onClick={() => handleLinkClick(lang.path)}
                    className="block text-sm text-zinc-600 hover:text-[#c05646] py-1 cursor-pointer text-left"
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Services */}
          <button
            onClick={() => handleLinkClick('/services')}
            className="block w-full text-left py-2 border-b border-zinc-100 text-sm font-semibold text-[#c05646] cursor-pointer"
          >
            Services
          </button>

          {/* Online Course */}
          <button
            onClick={() => handleLinkClick('/online-course')}
            className="block w-full text-left py-2 border-b border-zinc-100 text-sm font-semibold text-[#c05646] cursor-pointer"
          >
            Online Course
          </button>

          {/* Free Resource */}
          <button
            onClick={() => handleLinkClick('/free-resource')}
            className="block w-full text-left py-2 border-b border-zinc-100 text-sm font-semibold text-[#c05646] cursor-pointer"
          >
            Free Resource
          </button>

          {/* Contacts */}
          <button
            onClick={() => handleLinkClick('/contacts')}
            className="block w-full text-left py-2 border-b border-zinc-100 text-sm font-semibold text-[#c05646] cursor-pointer"
          >
            Contacts
          </button>

          {/* CRM (external) */}
          <a
            href="https://crm.travel-trade.co.in/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="flex w-full items-center gap-1.5 py-2 border-b border-zinc-100 text-sm font-semibold text-[#c05646]"
          >
            <span>CRM</span>
            <ExternalLink size={13} />
          </a>

          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenQuoteModal) onOpenQuoteModal('General Consultation');
                else onNavigate('/contacts');
              }}
              className="w-full py-3 rounded-xl bg-[#c05646] text-white text-center text-xs font-bold uppercase tracking-wider shadow-sm cursor-pointer"
            >
              Book Consultation &rarr;
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

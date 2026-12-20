import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { SITE_INFO } from '../data/initialData';

interface FooterProps {
  onNavClick: (sectionId: string) => void;
  onOpenAdmin: () => void;
  onOpenQuoteModal?: (commodity?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavClick, onOpenAdmin, onOpenQuoteModal }) => {
  return (
    <footer id="contact-section" className="bg-white text-zinc-900 pt-20 pb-12 border-t border-zinc-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Main Contact Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start text-left">
          
          {/* Left Column: Heading */}
          <div className="md:col-span-5 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f97316] block">
              Global Desk
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-zinc-950 font-['Poppins'] tracking-tight leading-tight">
              Let&apos;s expand your global trade <br />
              footprint <span className="text-[#f97316]">together.</span>
            </h2>
            <div className="orange-underline" />
          </div>

          {/* Center Column: Direct Contact Info (Email, Phone, Location) */}
          <div className="md:col-span-4 space-y-3.5 pt-2 text-xs sm:text-sm font-medium text-zinc-700">
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="flex items-center gap-3 hover:text-[#f97316] transition-colors"
            >
              <Mail size={16} className="text-zinc-800" />
              <span>{SITE_INFO.email}</span>
            </a>

            <a
              href={`tel:${SITE_INFO.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-3 hover:text-[#f97316] transition-colors"
            >
              <Phone size={16} className="text-zinc-800" />
              <span>{SITE_INFO.phone}</span>
            </a>

            <div className="flex items-center gap-3 text-zinc-700">
              <MapPin size={16} className="text-zinc-800" />
              <span>{SITE_INFO.address}</span>
            </div>
          </div>

          {/* Right Column: Let's Connect Social Buttons */}
          <div className="md:col-span-3 space-y-3 pt-2 text-left">
            <div className="text-xs font-bold text-zinc-900 font-['Poppins']">
              Let&apos;s Connect
            </div>

            <div className="flex items-center gap-2.5">
              {/* LinkedIn */}
              <a
                href={SITE_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-zinc-50 border border-zinc-200 flex items-center justify-center text-zinc-800 hover:text-[#f97316] hover:border-[#f97316] transition-colors shadow-2xs"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.6 1.6 0 0 0-1.6 1.6 1.6 1.6 0 0 0 1.6-1.6 1.6 1.6 0 0 0 1.6-1.6 1.6 1.6 0 0 0-1.6-1.6Z" />
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/${SITE_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-zinc-50 border border-zinc-200 flex items-center justify-center text-zinc-800 hover:text-[#25D366] hover:border-[#25D366] transition-colors shadow-2xs"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2m.01 1.67c4.54 0 8.24 3.7 8.24 8.24 0 2.2-.86 4.28-2.42 5.83a8.18 8.18 0 01-5.83 2.41c-1.46 0-2.88-.38-4.13-1.12l-.3-.18-3.07.81.82-2.99-.2-.31a8.18 8.18 0 01-1.25-4.45c0-4.54 3.7-8.24 8.24-8.24m4.52 11.59c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.01-1.24-.74-.66-1.24-1.48-1.39-1.73-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.44.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.3z"/>
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://www.youtube.com/@Travelandtrade"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-zinc-50 border border-zinc-200 flex items-center justify-center text-zinc-800 hover:text-red-600 hover:border-red-600 transition-colors shadow-2xs"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>

              {/* Email */}
              <a
                href={`mailto:${SITE_INFO.email}`}
                aria-label="Email"
                className="w-9 h-9 rounded-full bg-zinc-50 border border-zinc-200 flex items-center justify-center text-zinc-800 hover:text-[#f97316] hover:border-[#f97316] transition-colors shadow-2xs"
              >
                <Mail size={15} />
              </a>
            </div>
          </div>

        </div>

        {/* Structured Site Directory Navigation */}
        <div className="pt-10 border-t border-zinc-100 grid grid-cols-2 md:grid-cols-4 gap-8 text-left text-xs">
          {/* Col 1: Trade Advisory */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-zinc-950 font-['Poppins']">
              Trade Services
            </h4>
            <ul className="space-y-2 text-zinc-600">
              <li>
                <button onClick={() => onNavClick('/services')} className="hover:text-[#f97316] transition-colors cursor-pointer text-left">
                  Foreign Client Representation
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('/services')} className="hover:text-[#f97316] transition-colors cursor-pointer text-left">
                  Export Strategy &amp; Deals
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('/online-course')} className="hover:text-[#f97316] transition-colors cursor-pointer text-left font-medium text-zinc-900">
                  Online Export Course &rarr;
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('/free-resource')} className="hover:text-[#f97316] transition-colors cursor-pointer text-left">
                  Market Snapshots &amp; Guides
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2: Commodities */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-zinc-950 font-['Poppins']">
              Agri Commodities
            </h4>
            <ul className="space-y-2 text-zinc-600">
              <li>
                <button onClick={() => onOpenQuoteModal && onOpenQuoteModal('Turmeric')} className="hover:text-[#f97316] transition-colors cursor-pointer text-left">
                  Salem Turmeric Finger (Curcumin 4.5%+)
                </button>
              </li>
              <li>
                <button onClick={() => onOpenQuoteModal && onOpenQuoteModal('Chia Seeds')} className="hover:text-[#f97316] transition-colors cursor-pointer text-left">
                  Indian Chia &amp; Flax Seeds (99.9% Purity)
                </button>
              </li>
              <li>
                <button onClick={() => onOpenQuoteModal && onOpenQuoteModal('Red Chilli')} className="hover:text-[#f97316] transition-colors cursor-pointer text-left">
                  Guntur Teja Stemless Red Chilli
                </button>
              </li>
              <li>
                <button onClick={() => onOpenQuoteModal && onOpenQuoteModal('Basmati Rice')} className="hover:text-[#f97316] transition-colors cursor-pointer text-left">
                  Basmati Rice &amp; Saffron Lots
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Multilingual Research */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-zinc-950 font-['Poppins']">
              Multilingual Articles
            </h4>
            <ul className="space-y-2 text-zinc-600">
              <li>
                <button onClick={() => onNavClick('/english-article')} className="hover:text-[#f97316] transition-colors cursor-pointer text-left">
                  🇬🇧 English Trade Briefs
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('/thai-article')} className="hover:text-[#f97316] transition-colors cursor-pointer text-left">
                  🇹🇭 บทความภาษาไทย (Thai)
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('/vietnamese-article')} className="hover:text-[#f97316] transition-colors cursor-pointer text-left">
                  🇻🇳 Bài viết tiếng Việt (Vietnamese)
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('/arabic-article')} className="hover:text-[#f97316] transition-colors cursor-pointer text-left">
                  🇦🇪 المقالات العربية (Arabic)
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('/russian-article')} className="hover:text-[#f97316] transition-colors cursor-pointer text-left">
                  🇷🇺 Статьи на русском (Russian)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Corporate */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-zinc-950 font-['Poppins']">
              About &amp; Desk
            </h4>
            <ul className="space-y-2 text-zinc-600">
              <li>
                <button onClick={() => onNavClick('/our-story')} className="hover:text-[#f97316] transition-colors cursor-pointer text-left">
                  Founder Story &bull; Athish Ravikanth
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('/contacts')} className="hover:text-[#f97316] transition-colors cursor-pointer text-left">
                  Trade Desk Headquarters
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenQuoteModal && onOpenQuoteModal('General RFQ')}
                  className="hover:text-[#f97316] transition-colors cursor-pointer text-left font-bold text-[#f97316]"
                >
                  Request Container Quote &rarr;
                </button>
              </li>
              <li>
                <a
                  href="https://crm.travel-trade.co.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f97316] transition-colors text-left font-medium text-zinc-900"
                >
                  Travel-Trade CRM &#8599;
                </a>
              </li>
              <li>
                <button onClick={onOpenAdmin} className="text-zinc-400 hover:text-zinc-700 transition-colors cursor-pointer text-left">
                  Admin Console
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-zinc-100 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-400 gap-3">
          <div>
            &copy; {new Date().getFullYear()} Athish Ravikanth &bull; Travel &amp; Trade. All rights reserved. International Trade &amp; Agri Export Consultancy.
          </div>

          <div className="flex items-center gap-4 text-xs">
            <button
              onClick={() => onNavClick('/contacts')}
              className="text-zinc-500 hover:text-zinc-800 transition-colors cursor-pointer"
            >
              Contact Desk
            </button>
            <span>&bull;</span>
            <button
              onClick={onOpenAdmin}
              className="text-zinc-400 hover:text-zinc-700 transition-colors cursor-pointer"
            >
              Admin Login
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};


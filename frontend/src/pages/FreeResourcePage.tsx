import React, { useState } from 'react';
import { CheckCircle2, X, Mail } from 'lucide-react';
import { storageService } from '../services/storageService';

const snapshots = [
  {
    id: 'basmati',
    title: 'Basmati Rice Trade Report : India–Dubai 2025',
    subtext: 'Click the link, fill the form, and get the guide delivered to your email!',
    img: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=487,fit=crop/Yan6M3B8nJtzw6MK/rice-3506194_1280-AMq16x6e38IGKMqZ.jpg',
    align: 'text-left' // text left, image right
  },
  {
    id: 'makhana',
    title: '2025 Export Market Snapshot: Makhana to Dubai',
    subtext: 'Click the link, fill the form, and get the guide delivered to your email!',
    img: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=487,fit=crop/Yan6M3B8nJtzw6MK/fox-nuts-7143179_1280-AzGXB8BBn4Ho4GxK.jpg',
    align: 'text-right' // image left, text right
  },
  {
    id: 'cheese',
    title: '2025 Export Market Snapshot: Processed Cheese',
    subtext: 'Click the link, fill the form, and get the guide delivered to your email!',
    img: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=487,fit=crop/Yan6M3B8nJtzw6MK/image-16-ALpPl998q6Cgl57M.jpg',
    align: 'text-left' // text left, image right
  },
  {
    id: 'tea',
    title: '2025 Export Market Snapshot: TEA',
    subtext: 'Click the link, fill the form, and get the guide delivered to your email!',
    img: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=487,fit=crop/Yan6M3B8nJtzw6MK/tea-1869594_1280-Awv9G22L7liyvRax.jpg',
    align: 'text-right' // image left, text right
  },
  {
    id: 'iqf',
    title: 'IQF vs Dehydration: 2025 Market Report',
    subtext: 'Click the link, fill the form, and get the guide delivered to your email!',
    img: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=487,fit=crop/Yan6M3B8nJtzw6MK/3f5a6e8d-d196-4880-ad5e-3f831747ae53-AoPJkrrEx2Ik6rVa.jpg',
    align: 'text-left' // text left, image right
  }
];

export const FreeResourcePage: React.FC = () => {
  const [activeItem, setActiveItem] = useState<any>(null);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [delivered, setDelivered] = useState(false);

  const handleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;

    storageService.addInquiry({
      name,
      email,
      subject: `Market Snapshot Request: ${activeItem.title}`,
      message: `User requested download for snapshot: ${activeItem.title}`
    });

    setDelivered(true);
  };

  return (
    <div className="bg-white min-h-screen font-['DM_Sans']">
           {/* Exact Centered Title from Screenshot */}
      <section className="pt-20 pb-16 text-center px-6" data-reveal="fade-up">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#18191b] tracking-tight font-['Poppins']">
          Market Snapshots
        </h1>
      </section>

      {/* 5 Alternating Rows matching Screenshot exactly */}
      <section className="max-w-4xl mx-auto px-6 pb-28 space-y-16 sm:space-y-20" data-reveal-group>
        {snapshots.map((item, index) => {
          const isTextLeft = item.align === 'text-left';

          const textBlock = (
            <div className="flex-1 space-y-3 max-w-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-[#1f3a60] font-['Poppins'] leading-snug">
                {item.title}
              </h2>
              <p className="text-xs sm:text-[13px] text-zinc-500 leading-relaxed font-normal">
                {item.subtext}
              </p>
              <div className="pt-2">
                <button
                  onClick={() => {
                    setActiveItem(item);
                    setDelivered(false);
                  }}
                  className="px-6 py-2.5 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-sm active:scale-95 flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Download Free PDF</span>
                </button>
              </div>
            </div>
          );

          const imageBlock = (
            <div className="flex-1 w-full max-w-md aspect-[16/10] overflow-hidden rounded-xs bg-zinc-100 shadow-xs">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover hover:scale-103 transition-transform duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://images.unsplash.com/photo-1589924086389-f14f1ddf64b1?auto=format&fit=crop&w=600&q=80';
                }}
              />
            </div>
          );

          return (
            <div
              key={item.id}
              data-reveal-item
              className={`flex flex-col ${
                isTextLeft ? 'sm:flex-row' : 'sm:flex-row-reverse'
              } items-center justify-between gap-8 sm:gap-14`}
            >
              {textBlock}
              {imageBlock}
            </div>
          );
        })}
      </section>

      {/* Guide Delivery Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6 sm:p-8 relative">
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-black"
            >
              <X size={20} />
            </button>

            {delivered ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-xl font-bold text-zinc-900 font-['Poppins']">
                  Guide Sent to Your Inbox!
                </h3>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  We've delivered <strong>{activeItem.title}</strong> to <strong>{email}</strong>. Please check your inbox or spam folder.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setActiveItem(null)}
                    className="px-6 py-2.5 bg-[#18181a] text-white text-xs font-bold uppercase rounded-lg"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="mb-5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#f97316]">
                    Free Delivery
                  </span>
                  <h3 className="text-lg font-bold text-zinc-900 font-['Poppins'] mt-1">
                    {activeItem.title}
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1">
                    Enter your name and email to receive this comprehensive report directly in your inbox.
                  </p>
                </div>

                <form onSubmit={handleRequest} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">Your Name*</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikram Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-lg text-sm text-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">Email Address*</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. vikram@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-lg text-sm text-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-800"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3 bg-[#18181a] hover:bg-black text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all shadow-md flex items-center justify-center gap-2"
                    >
                      <Mail size={15} />
                      <span>Get Guide Now</span>
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};

import React, { useState } from 'react';
import { VideoItem, SITE_INFO } from '../data/initialData';
import { Play, ShieldAlert, Award, MessageSquare, PhoneCall } from 'lucide-react';

interface VideoInsightsProps {
  videos: VideoItem[];
  onConsultationClick?: () => void;
}

export const VideoInsights: React.FC<VideoInsightsProps> = ({ videos, onConsultationClick }) => {
  const [playingId, setPlayingId] = useState<string | null>(null);

  const mainVideo = videos[0] || {
    id: 'vid-1',
    title: 'Are You WASTING Money on Overpriced Pumpkin Seeds?',
    youtubeId: '6Y2IeR490no'
  };

  const sideVideo1 = videos[1] || {
    id: 'vid-2',
    title: 'Stop Paying TOO MUCH for Sunflower Seeds?',
    youtubeId: 'AVs45D_EBH0'
  };

  const sideVideo2 = videos[2] || {
    id: 'vid-3',
    title: 'Quinoa Market Fraud 76% Profit Margin',
    youtubeId: 'N7pyXnU56rk'
  };

  return (
    <section id="videos-section" className="bg-[#0b120e] text-white py-20 md:py-24 relative overflow-hidden border-b border-zinc-800">
      
      {/* Decorative Glows */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#ef4f4f]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-10 right-10 w-96 h-96 bg-[#ffd66b]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6" data-reveal="fade-up">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ef4f4f]/15 text-[#ef4f4f] text-[11px] font-bold uppercase tracking-wider mb-2.5 border border-[#ef4f4f]/30">
              <ShieldAlert size={14} />
              <span>MARKET TRUTH &bull; YOUTUBE INVESTIGATIONS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-['Poppins']">
              Exposing Agri Trade Margins &amp; Scams
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-2 max-w-xl font-normal">
              Athish Ravikanth breaks down real supply chain math, 76% middleman markups, and how to protect your capital.
            </p>
          </div>

          <a
            href="https://www.youtube.com/@travelandtrade"
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-auto px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-red-600/30 hover:-translate-y-0.5"
          >
            <Play size={14} className="fill-white" />
            <span>Subscribe on YouTube</span>
          </a>
        </div>

        {/* Asymmetrical Video Grid: 1 Large Left, 2 Stacked Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Large Left Video */}
          <div 
            data-reveal="slide-right"
            className="lg:col-span-7 bg-zinc-950 rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl relative min-h-[340px] sm:min-h-[440px] flex items-center justify-center hover:border-zinc-700 transition-all duration-300"
          >
            {playingId === mainVideo.youtubeId ? (
              <iframe
                className="w-full h-full min-h-[340px] sm:min-h-[440px]"
                src={`https://www.youtube.com/embed/${mainVideo.youtubeId}?autoplay=1`}
                title={mainVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div
                onClick={() => setPlayingId(mainVideo.youtubeId)}
                className="w-full h-full relative cursor-pointer group"
              >
                <img
                  src={`https://i.ytimg.com/vi/${mainVideo.youtubeId}/hqdefault.jpg`}
                  alt={mainVideo.title}
                  className="w-full h-full object-cover min-h-[340px] sm:min-h-[440px] group-hover:scale-103 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-between p-6 sm:p-8">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/90 text-white text-[11px] font-bold uppercase tracking-wider self-start shadow-md">
                    Featured Investigation
                  </div>

                  <div className="space-y-2">
                    <div className="w-16 h-12 bg-red-600 rounded-2xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform mb-3">
                      <Play size={22} className="fill-white text-white ml-0.5" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#ffd66b] transition-colors leading-tight font-['Poppins']">
                      {mainVideo.title}
                    </h3>
                    <p className="text-xs text-zinc-300">Click to watch immediate video breakdown</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 2 Stacked Right Videos */}
          <div className="lg:col-span-5 flex flex-col gap-6" data-reveal="slide-left">
            
            {/* Top Video */}
            <div className="reveal-init delay-100 flex-1 bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-800 shadow-lg relative min-h-[200px] flex items-center justify-center hover:border-zinc-700 transition-all duration-300">
              {playingId === sideVideo1.youtubeId ? (
                <iframe
                  className="w-full h-full min-h-[200px]"
                  src={`https://www.youtube.com/embed/${sideVideo1.youtubeId}?autoplay=1`}
                  title={sideVideo1.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div
                  onClick={() => setPlayingId(sideVideo1.youtubeId)}
                  className="w-full h-full relative cursor-pointer group"
                >
                  <img
                    src={`https://i.ytimg.com/vi/${sideVideo1.youtubeId}/hqdefault.jpg`}
                    alt={sideVideo1.title}
                    className="w-full h-full object-cover min-h-[200px] group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-8 bg-red-600 rounded-lg flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-transform">
                        <Play size={14} className="fill-white text-white ml-0.5" />
                      </div>
                      <h4 className="text-sm font-bold text-white group-hover:text-[#ffd66b] transition-colors line-clamp-2">
                        {sideVideo1.title}
                      </h4>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Video */}
            <div className="reveal-init delay-200 flex-1 bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-800 shadow-lg relative min-h-[200px] flex items-center justify-center hover:border-zinc-700 transition-all duration-300">
              {playingId === sideVideo2.youtubeId ? (
                <iframe
                  className="w-full h-full min-h-[200px]"
                  src={`https://www.youtube.com/embed/${sideVideo2.youtubeId}?autoplay=1`}
                  title={sideVideo2.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div
                  onClick={() => setPlayingId(sideVideo2.youtubeId)}
                  className="w-full h-full relative cursor-pointer group"
                >
                  <img
                    src={`https://i.ytimg.com/vi/${sideVideo2.youtubeId}/hqdefault.jpg`}
                    alt={sideVideo2.title}
                    className="w-full h-full object-cover min-h-[200px] group-hover:scale-103 transition-transform duration-300 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-8 bg-red-600 rounded-lg flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-transform">
                        <Play size={14} className="fill-white text-white ml-0.5" />
                      </div>
                      <h4 className="text-sm font-bold text-white group-hover:text-[#ffd66b] transition-colors line-clamp-2">
                        {sideVideo2.title}
                      </h4>
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};


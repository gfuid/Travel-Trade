import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
}) => {
  const imgHeight = size === 'sm' ? 'h-7' : size === 'lg' ? 'h-11' : 'h-9';
  const titleSize = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-lg' : 'text-[15px]';
  const subSize = size === 'sm' ? 'text-[8.5px]' : size === 'lg' ? 'text-[10px]' : 'text-[9.5px]';

  return (
    <div className={`inline-flex items-center gap-3 select-none group ${className}`}>
      {/* Official 4-Tile Brand Logo */}
      <img
        src="/logo.png"
        alt="Travel & Trade Logo"
        className={`${imgHeight} w-auto object-contain transition-transform duration-200 group-hover:scale-105`}
      />

      {showText && (
        <div className="flex flex-col text-left leading-none justify-center">
          <span className={`font-['Poppins'] font-black tracking-tight text-zinc-950 ${titleSize}`}>
            Travel &amp; Trade
          </span>
          <span className={`font-semibold text-zinc-500 uppercase tracking-widest mt-1 ${subSize}`}>
            Athish Ravikanth
          </span>
        </div>
      )}
    </div>
  );
};


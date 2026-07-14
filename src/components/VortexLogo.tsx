import React, { useState } from 'react';

interface VortexLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  animate?: boolean;
  theme?: 'light' | 'dark';
}

export default function VortexLogo({
  className = '',
  size = 'md',
  showText = true,
  animate = true,
  theme = 'light',
}: VortexLogoProps) {
  const [logoSrcIndex, setLogoSrcIndex] = useState(0);
  const [logoError, setLogoError] = useState(false);

  const logoSources = [
    '/logo.png',
    '/assets/logo.png',
    '/logo.jpg',
    '/logo.svg',
    '/logo.webp',
    '/assets/logo.jpg',
    '/assets/logo.svg',
    '/assets/logo.webp',
  ];

  const handleLogoError = () => {
    if (logoSrcIndex < logoSources.length - 1) {
      setLogoSrcIndex(logoSrcIndex + 1);
    } else {
      setLogoError(true);
    }
  };

  const sizeMap = {
    sm: { svg: 'w-9 h-9', text: 'text-xs', sub: 'text-[8px]', gap: 'gap-1' },
    md: { svg: 'w-16 h-16', text: 'text-lg tracking-wider', sub: 'text-[10px] tracking-widest', gap: 'gap-2' },
    lg: { svg: 'w-28 h-28', text: 'text-2xl tracking-widest', sub: 'text-xs tracking-[0.2em]', gap: 'gap-3' },
    xl: { svg: 'w-40 h-40', text: 'text-3xl tracking-widest', sub: 'text-sm tracking-[0.25em]', gap: 'gap-4' },
  };

  const currentSize = sizeMap[size];
  const isDark = theme === 'dark';

  const renderLogoSymbol = () => {
    if (!logoError) {
      return (
        <img
          src={logoSources[logoSrcIndex]}
          alt="Vortex Logo"
          onError={handleLogoError}
          className={`${currentSize.svg} rounded-xl object-contain select-none shadow-sm`}
          referrerPolicy="no-referrer"
        />
      );
    }

    // Mathematical representation of a single vortex swirl blade
    return (
      <svg
        viewBox="0 0 100 100"
        className={`${currentSize.svg} drop-shadow-md select-none transition-transform duration-500 group-hover:scale-105`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Smooth gold to warm-orange gradient */}
          <linearGradient id="vortexOrangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f97316" /> {/* bright orange */}
            <stop offset="50%" stopColor="#f59e0b" /> {/* bright gold */}
            <stop offset="100%" stopColor="#ea580c" /> {/* deep orange */}
          </linearGradient>
          
          <path
            id="vortex-blade"
            d="M 50 15 
               C 64 15, 80 25, 78 45 
               C 72 32, 60 26, 50 26 
               C 40 26, 34 34, 35 44 
               C 28 32, 38 18, 50 15 Z"
            fill="url(#vortexOrangeGrad)"
          />
        </defs>

        {/* Group to allow rotation animation */}
        <g className={`${animate ? 'animate-[spin_120s_linear_infinite] hover:animate-[spin_20s_linear_infinite]' : ''} origin-center`}>
          <use href="#vortex-blade" />
          <use href="#vortex-blade" transform="rotate(45 50 50)" />
          <use href="#vortex-blade" transform="rotate(90 50 50)" />
          <use href="#vortex-blade" transform="rotate(135 50 50)" />
          <use href="#vortex-blade" transform="rotate(180 50 50)" />
          <use href="#vortex-blade" transform="rotate(225 50 50)" />
          <use href="#vortex-blade" transform="rotate(270 50 50)" />
          <use href="#vortex-blade" transform="rotate(315 50 50)" />
        </g>

        {/* Inner core circle for clean geometry */}
        <circle cx="50" cy="50" r="4" fill="#f59e0b" className="opacity-80" />
      </svg>
    );
  };

  return (
    <div className={`flex flex-col items-center justify-center text-center ${className} ${currentSize.gap}`}>
      {/* Logo Graphic Symbol */}
      <div className="relative group">
        {renderLogoSymbol()}
      </div>

      {/* Brand Text */}
      {showText && (
        <div className="flex flex-col items-center">
          <h1 className={`font-display font-bold uppercase ${currentSize.text} ${isDark ? 'text-white' : 'text-slate-900'}`}>
            VORTEX DIGITAL
          </h1>
          
          <div className="flex items-center w-full justify-center gap-2 mt-0.5">
            <span className={`h-[1px] flex-grow max-w-[20px] ${isDark ? 'bg-white/40' : 'bg-slate-300'}`} />
            <span className={`font-sans font-medium uppercase ${currentSize.sub} ${isDark ? 'text-white/80' : 'text-slate-500'}`}>
              MYANMAR
            </span>
            <span className={`h-[1px] flex-grow max-w-[20px] ${isDark ? 'bg-white/40' : 'bg-slate-300'}`} />
          </div>
        </div>
      )}
    </div>
  );
}

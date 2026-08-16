import React from 'react';

interface BlazeEmblemProps {
  className?: string;
  glow?: boolean;
  size?: number;
}

export const BlazeEmblem: React.FC<BlazeEmblemProps> = ({ 
  className = "w-12 h-12 text-[#C41616]", 
  glow = true,
  size
}) => {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`} style={size ? { width: size, height: size } : undefined}>
      {glow && (
        <div className="absolute inset-0 bg-[#C41616] blur-xl opacity-40 rounded-full animate-pulse-glow pointer-events-none" />
      )}
      <svg
        viewBox="0 0 100 120"
        fill="currentColor"
        className="w-full h-full relative z-10 drop-shadow-[0_0_12px_rgba(196,22,22,0.6)]"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Rebellious Flame Body */}
        <path
          d="M 52 2 C 53 18, 59 28, 64 36 C 70 24, 69 15, 68 8 C 76 22, 85 42, 85 64 C 85 88, 68 114, 48 114 C 28 114, 15 92, 15 68 C 15 44, 28 26, 38 18 C 36 28, 40 40, 46 46 C 47 34, 48 18, 52 2 Z"
          fill="currentColor"
        />
        {/* Left Flame Wing Flares */}
        <path
          d="M 22 55 C 16 62, 12 72, 14 84 C 18 78, 24 76, 28 75 C 24 68, 23 60, 22 55 Z"
          fill="currentColor"
        />
        {/* Right Flame Wing Flares */}
        <path
          d="M 78 50 C 85 58, 88 68, 86 80 C 82 74, 76 72, 72 71 C 76 64, 77 56, 78 50 Z"
          fill="currentColor"
        />
        {/* Embedded Chili Pepper Silhouette in Center/Core Cutout */}
        <path
          d="M 56 46 C 58 43, 62 43, 63 47 C 64 52, 57 58, 52 64 C 47 70, 42 79, 44 88 C 45 93, 49 97, 54 96 C 46 100, 36 94, 34 85 C 32 74, 40 62, 47 54 C 52 48, 54 44, 56 46 Z"
          fill="#050505"
        />
        {/* Chili Pepper Stem Accent */}
        <path
          d="M 62 44 C 64 40, 68 39, 71 41 C 67 42, 65 44, 63 47 Z"
          fill="#050505"
        />
      </svg>
    </div>
  );
};

export const BlazeLogoText: React.FC<{ className?: string; withEmblem?: boolean }> = ({ 
  className = "",
  withEmblem = true
}) => {
  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      {withEmblem && <BlazeEmblem className="w-9 h-11 text-[#C41616] mb-1.5" glow />}
      <span className="font-display text-4xl tracking-wider text-[#C41616] font-bold leading-none flex items-center">
        BLAZE
        <span className="text-[10px] text-[#C41616]/70 ml-1 -mt-4 font-sans font-semibold tracking-normal">TM</span>
      </span>
      <div className="flex items-center space-x-2 w-full justify-center mt-1">
        <span className="h-[1px] w-4 bg-[#C41616]"></span>
        <span className="text-[10px] tracking-[0.35em] text-[#C41616] font-bold uppercase font-sans">
          CHILI OIL
        </span>
        <span className="h-[1px] w-4 bg-[#C41616]"></span>
      </div>
    </div>
  );
};

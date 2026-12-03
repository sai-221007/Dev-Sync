import React from 'react';

interface DevSyncLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  showTagline?: boolean;
  animated?: boolean;
  className?: string;
  use3D?: boolean;
}

export const DevSyncLogo: React.FC<DevSyncLogoProps> = ({
  size = 'md',
  showText = true,
  showTagline = false,
  animated = false,
  className = '',
  use3D = true,
}) => {
  const sizeMap = {
    xs: { icon: 24, text: 'text-base', subtext: 'text-[9px]' },
    sm: { icon: 30, text: 'text-lg', subtext: 'text-[10px]' },
    md: { icon: 40, text: 'text-xl', subtext: 'text-xs' },
    lg: { icon: 52, text: 'text-2xl', subtext: 'text-sm' },
    xl: { icon: 68, text: 'text-3xl', subtext: 'text-base' },
  };

  const dim = sizeMap[size];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* 3D Rendered DevSync Isometric Emblem */}
      <div className="relative flex items-center justify-center shrink-0 group">
        {use3D ? (
          <div
            className="relative rounded-2xl overflow-hidden p-0.5 bg-gradient-to-tr from-[#39D9FF]/40 via-[#5575FF]/30 to-[#5BFFC8]/40 shadow-lg shadow-[#39D9FF]/20 group-hover:shadow-[#39D9FF]/40 transition-all duration-300"
            style={{ width: dim.icon, height: dim.icon }}
          >
            <img
              src="/assets/devsync_3d_logo.jpg"
              alt="DevSync 3D Emblem"
              className="w-full h-full object-cover rounded-[14px] transform group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 rounded-[14px] ring-1 ring-white/20 pointer-events-none" />
          </div>
        ) : (
          <svg
            width={dim.icon}
            height={dim.icon}
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="64" height="64" rx="16" fill="#0D1527" />
            <path
              d="M21 17L12 32L21 47"
              stroke="#39D9FF"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M43 17L52 32L43 47"
              stroke="#5BFFC8"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M21 24C30 24 33 27 33 32C33 37 36 40 43 40"
              stroke="#39D9FF"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="21" cy="32" r="3.5" fill="#39D9FF" />
            <circle cx="43" cy="32" r="3.5" fill="#5BFFC8" />
          </svg>
        )}

        {animated && (
          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5BFFC8] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#5BFFC8]"></span>
          </span>
        )}
      </div>

      {/* DevSync Wordmark */}
      {showText && (
        <div className="flex flex-col">
          <div className={`font-heading font-extrabold tracking-tight flex items-center leading-none ${dim.text}`}>
            <span className="text-white">Dev</span>
            <span className="text-[#39D9FF] ml-0.5">Sync</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#5BFFC8] ml-1 self-baseline mt-1 animate-pulse"></span>
          </div>
          {showTagline && (
            <span className={`text-[#93A0B8] font-medium tracking-wider uppercase mt-1 ${dim.subtext}`}>
              Code Together. Build Beyond.
            </span>
          )}
        </div>
      )}
    </div>
  );
};
export default DevSyncLogo;

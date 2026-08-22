import React from "react";

// NOTE: Placeholder logo for Blandi Land. When the client's real logo file
// arrives, replace the <svg>...</svg> mark below with an <img src="..." />
// (or new SVG paths). Keep the wrapper <div>, brand-name span, and location
// span so the header/footer layout remains identical.
export const Logo = ({ className = "h-10 w-auto", showText = true }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`} data-testid="brand-logo">
      <svg
        viewBox="0 0 64 64"
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-10 flex-shrink-0"
        aria-label="Blandi Land Logo"
      >
        {/* Outer ring */}
        <circle cx="32" cy="32" r="30" fill="#2E7D32" />
        <circle cx="32" cy="32" r="30" fill="none" stroke="#000" strokeWidth="2" />

        {/* Grass blades */}
        <g transform="translate(0,4)">
          <path d="M14 46 L18 26 L22 46 Z" fill="#81C784" />
          <path d="M20 46 L24 22 L28 46 Z" fill="#FFFFFF" />
          <path d="M26 46 L30 18 L34 46 Z" fill="#81C784" />
          <path d="M32 46 L36 22 L40 46 Z" fill="#FFFFFF" />
          <path d="M38 46 L42 26 L46 46 Z" fill="#81C784" />
        </g>

        {/* Scissors */}
        <g stroke="#000" strokeWidth="1.6" fill="none" strokeLinecap="round">
          <circle cx="22" cy="16" r="3.2" fill="#FFFFFF" />
          <circle cx="42" cy="16" r="3.2" fill="#FFFFFF" />
          <line x1="24.5" y1="18" x2="40" y2="32" />
          <line x1="39.5" y1="18" x2="24" y2="32" />
        </g>

        {/* Ground bar */}
        <rect x="6" y="50" width="52" height="3" fill="#000" />
      </svg>
      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className="font-heading font-extrabold text-[#000] text-lg tracking-tight"
            data-testid="brand-name"
          >
            BLANDI LAND
          </span>
          <span
            className="font-sub text-[10px] uppercase tracking-[0.25em] text-[#2E7D32] mt-1"
            data-testid="brand-location"
          >
            Etobicoke · Ontario
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;

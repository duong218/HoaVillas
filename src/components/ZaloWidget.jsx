import { useState, useEffect } from 'react';
import { trackEvent } from '../utils/tracking';

/* ─── Inline Zalo SVG icon ───────────────────────────── */
const ZaloLogo = () => (
  <svg width="28" height="28" viewBox="0 0 48 48" fill="none">
    <path
      d="M12.5 17.5h14.2l-9.2 13h9.5"
      stroke="white"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <path
      d="M33 17.5v13"
      stroke="white"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    <circle cx="33" cy="14" r="2" fill="white" />
  </svg>
);

const ZALO_URL = `https://zalo.me/${import.meta.env.VITE_ZALO_OA_ID || 'ZALO_OA_ID'}`;

export default function ZaloWidget() {
  const [showTooltip, setShowTooltip] = useState(false);

  /* Auto-toggle tooltip every 5 seconds */
  useEffect(() => {
    const interval = setInterval(() => {
      setShowTooltip(true);
      setTimeout(() => setShowTooltip(false), 2500);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-24 right-6 z-50 group">
      <a
        href={ZALO_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent.allContact()}
        aria-label="Chat Zalo"
        className="block relative"
      >
        {/* Pulse rings */}
        <span className="absolute inset-0 rounded-full bg-[#0068FF] animate-ping opacity-25" />
        <span
          className="absolute inset-0 rounded-full bg-[#0068FF] animate-ping opacity-15"
          style={{ animationDelay: '0.3s' }}
        />

        {/* Main button */}
        <div className="relative w-14 h-14 bg-[#0068FF] rounded-full flex items-center justify-center shadow-lg shadow-[#0068FF]/30 hover:scale-110 transition-transform cursor-pointer">
          <ZaloLogo />
        </div>
      </a>

      {/* Tooltip */}
      <div
        className={`
          absolute right-[72px] top-1/2 -translate-y-1/2 
          bg-wood-900 text-white text-sm font-body px-4 py-2 rounded-xl
          whitespace-nowrap shadow-lg border border-white/10
          transition-all duration-300 pointer-events-none
          ${showTooltip ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'}
          group-hover:opacity-100 group-hover:translate-x-0
        `}
      >
        Chat Zalo ngay!
        {/* Arrow */}
        <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 bg-wood-900 border-r border-b border-white/10 rotate-[-45deg]" />
      </div>
    </div>
  );
}

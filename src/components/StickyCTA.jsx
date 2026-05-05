import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, X } from 'lucide-react';
import { trackEvent } from '../utils/tracking';

/* ─── Inline Zalo SVG icon ────────────────────────────── */
const ZaloIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="24" fill="white" />
    <path
      d="M12.5 17.5h14.2l-9.2 13h9.5"
      stroke="#0068FF"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <path
      d="M33 17.5v13"
      stroke="#0068FF"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    <circle cx="33" cy="14" r="2" fill="#0068FF" />
  </svg>
);

import logo from '../public/logo.png';

const PHONE_NUMBER = import.meta.env.VITE_PHONE_NUMBER || '+84-xxx-xxx-xxxx';
const ZALO_URL = `https://zalo.me/${import.meta.env.VITE_ZALO_OA_ID || 'ZALO_OA_ID'}`;

export default function StickyCTA() {
  const [visible, setVisible] = useState(false);
  const [closed, setClosed] = useState(false);
  const [contactInView, setContactInView] = useState(false);

  /* Check localStorage on mount */
  useEffect(() => {
    if (localStorage.getItem('ctaClosed') === 'true') {
      setClosed(true);
    }
  }, []);

  /* Show after scrolling past 100vh */
  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Hide when ContactSection is in view */
  useEffect(() => {
    const contactEl = document.getElementById('contact');
    if (!contactEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => setContactInView(entry.isIntersecting),
      { threshold: 0.3 },
    );
    observer.observe(contactEl);
    return () => observer.disconnect();
  }, []);

  const handleClose = () => {
    setClosed(true);
    localStorage.setItem('ctaClosed', 'true');
  };

  const show = visible && !closed && !contactInView;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 z-50"
        >
          {/* Glass bar */}
          <div className="bg-wood-900/95 backdrop-blur-xl border-t border-white/10 shadow-[0_-4px_30px_rgba(0,0,0,.4)]">
            <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-3 md:gap-6">

              {/* Brand + tagline */}
              <div className="hidden md:flex items-center gap-4 min-w-0">
                <div className="flex items-center gap-2">
                  <img src={logo} alt="Logo" className="w-6 h-6 object-contain rounded-full" />
                  <span className="font-display text-lg tracking-[0.15em] text-wood-50 whitespace-nowrap">
                    DƯƠNG HÒA
                  </span>
                </div>
                <span className="text-wood-300 text-xs font-body tracking-wider whitespace-nowrap">
                  Từ 8,5 tỷ · Ưu đãi T6
                </span>
              </div>

              {/* CTA Buttons */}
              <div className="flex w-full md:w-auto gap-2 md:gap-3">
                <a
                  href={`tel:${PHONE_NUMBER.replace(/[\s\-]/g, '')}`}
                  onClick={() => trackEvent.allContact()}
                  className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 md:px-6 py-3 rounded-full border border-wood-400 text-wood-400 hover:bg-wood-400 hover:text-white text-[10px] md:text-xs font-body tracking-wider md:tracking-[0.15em] uppercase transition-all active:scale-95"
                >
                  <Phone size={14} />
                  <span className="whitespace-nowrap">Gọi Ngay</span>
                </a>

                <a
                  href={ZALO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent.allContact()}
                  className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 md:px-6 py-3 rounded-full bg-[#0068FF] hover:bg-[#0055DD] text-white text-[10px] md:text-xs font-body tracking-wider md:tracking-[0.15em] uppercase transition-all active:scale-95"
                >
                  <ZaloIcon size={16} />
                  <span className="whitespace-nowrap">Zalo</span>
                </a>

                <button
                  onClick={() => window.lenis ? window.lenis.scrollTo('#contact') : document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 md:px-6 py-3 rounded-full bg-wood-400 hover:bg-wood-500 text-white text-[10px] md:text-xs font-body tracking-wider md:tracking-[0.15em] uppercase transition-all active:scale-95"
                >
                  <span className="whitespace-nowrap">Nhận Tư Vấn</span>
                </button>
              </div>

              {/* Close button */}
              <button
                onClick={handleClose}
                aria-label="Đóng thanh CTA"
                className="absolute top-2 right-2 md:static md:ml-2 w-7 h-7 rounded-full flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

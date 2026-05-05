import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Play } from 'lucide-react';
import { HERO_VIDEO, PROJECT_VIDEO_URL, HERO_CONTENT, HERO_STATS } from '../data/heroConfig';

export default function HeroSection() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        console.log("Autoplay was prevented, showing fallback.");
      });
    }
  }, []);

  const handleVideoClick = () => {
    if (PROJECT_VIDEO_URL) {
      window.open(PROJECT_VIDEO_URL, '_blank', 'noopener,noreferrer');
    }
  };

  const scrollToCollection = () => {
    if (window.lenis) {
      window.lenis.scrollTo('#collection');
    } else {
      const collectionSection = document.getElementById('collection');
      if (collectionSection) {
        collectionSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex flex-col noise-overlay">
      {/* LAYER Z-0: VIDEO & FALLBACK */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url('${HERO_VIDEO.fallbackImage}')` }}
        />
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          crossOrigin="anonymous"
          className="absolute inset-0 w-full h-full object-cover scale-105"
          style={{ pointerEvents: 'none' }}
        >
          {HERO_VIDEO.sources.map((source, i) => (
            <source key={i} src={source.src} type={source.type} />
          ))}
        </video>
      </div>

      {/* LAYER Z-10: GRADIENT OVERLAYS */}
      <div className="absolute inset-0 z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-wood-900/95 via-wood-900/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-wood-900/90 via-transparent to-transparent" />
      </div>

      {/* LAYER Z-20: CONTENT */}
      <div className="flex-grow flex items-center relative z-20">
        <motion.div style={{ y }} className="max-w-7xl mx-auto px-6 w-full pt-32 pb-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 bg-wood-400/20 border border-wood-400/30 px-4 py-1 rounded-full mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-wood-400 animate-pulse" />
              <span className="text-wood-400 text-[10px] tracking-[0.2em] font-body uppercase">{HERO_CONTENT.badge}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-4xl sm:text-6xl md:text-8xl lg:text-[100px] text-wood-50 leading-[1.1] md:leading-[0.95] mb-6 md:mb-10 font-light"
            >
              {HERO_CONTENT.heading.line1} <br />
              <span className="italic text-wood-400">{HERO_CONTENT.heading.highlight}</span> {HERO_CONTENT.heading.line2}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="text-white/60 text-base md:text-xl font-body max-w-lg mb-8 md:mb-12 leading-relaxed"
            >
              {HERO_CONTENT.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="flex flex-wrap gap-6 items-center"
            >
              <button
                onClick={scrollToCollection}
                className="bg-wood-400 hover:bg-wood-500 text-white px-10 py-5 rounded-sm font-body tracking-[0.2em] transition-all transform hover:-translate-y-1 active:scale-95 text-xs gold-glow uppercase"
              >
                {HERO_CONTENT.ctaButton}
              </button>
              {PROJECT_VIDEO_URL && (
                <button
                  onClick={handleVideoClick}
                  className="flex items-center gap-4 group text-wood-50 hover:text-wood-400 transition-all"
                >
                  <span className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-wood-900 transition-all">
                    <Play size={16} fill="currentColor" />
                  </span>
                  <span className="text-xs tracking-widest uppercase font-body">{HERO_CONTENT.videoButton}</span>
                </button>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Info Bar */}
      <div className="relative z-20 w-full px-6 pb-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-8 border-t border-white/10 pt-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="flex gap-12 md:gap-24"
          >
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-display text-4xl text-wood-400">{stat.value}</span>
                <span className="font-body text-[10px] uppercase tracking-widest text-white/40 mt-1">{stat.label}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="hidden md:flex flex-col items-center gap-6"
          >
            <span className="font-body text-[10px] uppercase tracking-[0.5em] [writing-mode:vertical-rl] text-white/40">Cuộn Để Khám Phá</span>
            <div className="w-[1px] h-20 bg-gradient-to-b from-wood-400 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

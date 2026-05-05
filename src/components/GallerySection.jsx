import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_HEADING, GALLERY_IMAGES } from '../data/galleryConfig';

export default function GallerySection() {
  const [selectedIdx, setSelectedIdx] = useState(null);

  useEffect(() => {
    if (selectedIdx !== null && window.lenis) {
      window.lenis.stop();
    } else if (window.lenis) {
      window.lenis.start();
    }
    
    return () => {
      if (window.lenis) window.lenis.start();
    };
  }, [selectedIdx]);

  // Split images for the grid layout (4 primary images)
  const featured = GALLERY_IMAGES.find((img) => img.featured);
  const small = GALLERY_IMAGES.filter((img) => !img.featured && !img.bottom).slice(0, 2);
  const bottom = GALLERY_IMAGES.find((img) => img.bottom);

  const openLightbox = (index) => setSelectedIdx(index);
  const closeLightbox = () => setSelectedIdx(null);
  
  const nextImage = (e) => {
    e.stopPropagation();
    setSelectedIdx((prev) => (prev + 1) % GALLERY_IMAGES.length);
  };
  
  const prevImage = (e) => {
    e.stopPropagation();
    setSelectedIdx((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
  };

  return (
    <section className="py-24 bg-wood-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 relative z-10">
          <h2 className="text-4xl md:text-6xl mb-4 font-light text-wood-900 tracking-tight">
            {GALLERY_HEADING.title} <span className="italic font-display text-wood-500 drop-shadow-sm">{GALLERY_HEADING.highlight}</span>
          </h2>
          <p className="text-wood-500/80 font-body tracking-[0.4em] text-[11px] uppercase font-medium">
            {GALLERY_HEADING.subtitle}
          </p>
          <div className="w-20 h-1 bg-wood-400 mx-auto mt-6 rounded-full opacity-30" />
        </div>

        {/* ── Photo Grid ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-4 h-[600px] md:h-[800px]">
          {/* Featured — large left */}
          {featured && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              onClick={() => openLightbox(GALLERY_IMAGES.indexOf(featured))}
              className="col-span-2 row-span-2 overflow-hidden rounded-[32px] group cursor-pointer relative"
            >
              <img
                src={featured.src}
                alt={featured.alt}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-wood-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-[10px] tracking-[0.4em] uppercase border border-white/30 px-6 py-2 rounded-full backdrop-blur-sm">Phóng lớn</span>
              </div>
            </motion.div>
          )}

          {/* Small — top right */}
          {small.map((img, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => openLightbox(GALLERY_IMAGES.indexOf(img))}
              className="col-span-1 row-span-1 overflow-hidden rounded-[32px] group cursor-pointer relative"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-wood-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-[10px] tracking-[0.4em] uppercase border border-white/30 px-4 py-1.5 rounded-full backdrop-blur-sm">Xem</span>
              </div>
            </motion.div>
          ))}

          {/* Bottom — wide right */}
          {bottom && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              onClick={() => openLightbox(GALLERY_IMAGES.indexOf(bottom))}
              className="col-span-2 row-span-1 overflow-hidden rounded-[32px] group cursor-pointer relative"
            >
              <img
                src={bottom.src}
                alt={bottom.alt}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-wood-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-[10px] tracking-[0.4em] uppercase border border-white/30 px-6 py-2 rounded-full backdrop-blur-sm">Khám phá</span>
              </div>
            </motion.div>
          )}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <button 
            onClick={() => openLightbox(0)}
            className="text-wood-500 hover:text-wood-800 font-body text-[11px] tracking-[0.3em] uppercase flex items-center gap-3 mx-auto group transition-all"
          >
            TẤT CẢ HÌNH ẢNH <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>

      {/* ── Lightbox Modal ── */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-wood-950/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 md:p-10"
            onClick={closeLightbox}
          >
            {/* Top Bar */}
            <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center text-white/50">
              <span className="text-[10px] tracking-[0.3em] font-body uppercase">
                {selectedIdx + 1} / {GALLERY_IMAGES.length} – {GALLERY_IMAGES[selectedIdx].alt}
              </span>
              <button 
                onClick={closeLightbox}
                className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Main Image */}
            <div className="relative w-full max-w-6xl aspect-[16/10] md:aspect-[16/9] flex items-center justify-center">
              {/* Navigation */}
              <button 
                onClick={prevImage}
                className="absolute left-4 md:-left-20 z-10 w-14 h-14 rounded-full bg-white/5 hover:bg-wood-400 flex items-center justify-center text-white transition-all active:scale-95"
              >
                <ChevronLeft size={24} />
              </button>
              
              <button 
                onClick={nextImage}
                className="absolute right-4 md:-right-20 z-10 w-14 h-14 rounded-full bg-white/5 hover:bg-wood-400 flex items-center justify-center text-white transition-all active:scale-95"
              >
                <ChevronRight size={24} />
              </button>

              <motion.img
                key={selectedIdx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: 'spring', damping: 25 }}
                src={GALLERY_IMAGES[selectedIdx].src}
                alt={GALLERY_IMAGES[selectedIdx].alt}
                className="w-full h-full object-contain md:object-cover rounded-3xl md:rounded-[40px] shadow-2xl"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/constants';

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const cardsToShow = 3;

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % (TESTIMONIALS.length - (cardsToShow - 1)));
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + (TESTIMONIALS.length - (cardsToShow - 1))) % (TESTIMONIALS.length - (cardsToShow - 1)));
  };

  return (
    <section className="py-24 md:py-32 bg-wood-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div>
            <span className="text-wood-400 font-body text-[11px] tracking-[0.4em] uppercase mb-4 block">Đặc quyền sống</span>
            <h2 className="text-4xl md:text-6xl text-wood-900 font-light leading-tight">
              Cảm Nhận Từ <br /><span className="italic text-wood-500">Khách Hàng</span>
            </h2>
          </div>
          <div className="flex gap-4">
            <button
              onClick={prev}
              className="w-14 h-14 rounded-full border border-wood-200 flex items-center justify-center text-wood-400 hover:bg-wood-400 hover:text-white transition-all group"
            >
              <ChevronLeft size={24} className="group-active:scale-90 transition-transform" />
            </button>
            <button
              onClick={next}
              className="w-14 h-14 rounded-full border border-wood-200 flex items-center justify-center text-wood-400 hover:bg-wood-400 hover:text-white transition-all group"
            >
              <ChevronRight size={24} className="group-active:scale-90 transition-transform" />
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <motion.div
            animate={{ x: `-${currentIndex * (100 / (typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 3))}%` }}
            transition={{ type: "spring", damping: 25, stiffness: 120 }}
            className="flex gap-6 md:gap-8"
          >
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="min-w-full md:min-w-[calc(33.333%-22px)] bg-white p-10 md:p-12 rounded-[40px] shadow-sm border border-wood-200/50 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-8">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Sparkles key={star} size={14} className="text-wood-400 fill-wood-400" />
                    ))}
                  </div>
                  <p className="text-wood-900/70 font-body text-base md:text-lg leading-relaxed italic">"{t.text}"</p>
                </div>
                <div className="mt-12 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-wood-100 flex items-center justify-center text-wood-400 font-display text-xl">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-wood-900 font-display text-lg leading-none mb-1">{t.name}</h4>
                    <span className="text-wood-400 font-body text-[10px] tracking-widest uppercase">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

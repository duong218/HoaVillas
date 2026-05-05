import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { VillaCard, VillaDetailModal } from './VillaCard';
import { useVillas } from '../hooks/useVillas';

export default function VillaCollection() {
  const { data: villas, loading } = useVillas();
  const [showMore, setShowMore] = useState(false);
  const [selectedVilla, setSelectedVilla] = useState(null);

  const displayedVillas = showMore ? villas : villas.slice(0, 3);

  return (
    <section id="collection" className="py-24 md:py-32 bg-wood-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative mb-24">
          <span className="absolute -top-20 -left-8 text-[180px] font-display text-white/5 select-none pointer-events-none tracking-tighter">01</span>
          <div className="relative z-10 pl-4 border-l border-wood-400/30 ml-4">
            <h2 className="text-5xl md:text-7xl font-light">Bộ Sưu Tập <br /> <span className="italic text-wood-400">Độc Bản</span></h2>
          </div>
        </div>

        {loading ? (
          /* Loading Skeleton */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-wood-800 rounded-3xl overflow-hidden animate-pulse">
                <div className="aspect-[4/5] bg-white/5" />
                <div className="p-8 space-y-4">
                  <div className="h-2 w-20 bg-white/5 rounded" />
                  <div className="h-8 w-40 bg-white/5 rounded" />
                  <div className="h-4 w-32 bg-white/5 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {displayedVillas.map((villa, idx) => (
                <VillaCard
                  key={villa.name}
                  villa={villa}
                  index={idx}
                  onClick={() => setSelectedVilla(villa)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {!showMore && villas.length > 3 && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex justify-center mt-20"
          >
            <button
              onClick={() => setShowMore(true)}
              className="group flex flex-col items-center gap-4 text-wood-400 hover:text-wood-50 transition-colors"
            >
              <span className="text-[10px] tracking-[0.5em] uppercase font-body">Xem thêm bộ sưu tập</span>
              <div className="w-12 h-12 rounded-full border border-wood-400/30 flex items-center justify-center group-hover:bg-wood-400 group-hover:text-wood-900 transition-all">
                <ChevronDown size={20} className="group-hover:translate-y-1 transition-transform" />
              </div>
            </button>
          </motion.div>
        )}
      </div>

      <VillaDetailModal
        villa={selectedVilla}
        isOpen={!!selectedVilla}
        onClose={() => setSelectedVilla(null)}
      />
    </section>
  );
}

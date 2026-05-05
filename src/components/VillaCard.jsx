import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check } from 'lucide-react';

export function VillaCard({ villa, index, onClick }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 }
      }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      onClick={onClick}
      className={`relative group overflow-hidden bg-wood-800 border border-white/5 rounded-3xl cursor-pointer ${index === 1 ? 'md:-mt-8' : ''}`}
    >
      <div className="aspect-[4/5] overflow-hidden">
        <img
          src={villa.image}
          alt={villa.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-wood-900 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
      </div>

      <div className="p-8 relative">
        <span className="text-[10px] tracking-[0.2em] font-body text-wood-400 uppercase mb-2 block">{villa.type}</span>
        <h3 className="text-3xl mb-4 text-wood-50 group-hover:text-wood-400 transition-colors uppercase font-light">{villa.name}</h3>
        <div className="flex gap-6 text-white/50 text-xs font-body mb-8">
          <span>{villa.area}</span>
          <span className="w-1 h-1 rounded-full bg-wood-400/30 self-center" />
          <span>{villa.rooms}</span>
        </div>
        <div className="flex justify-between items-center pt-6 border-t border-white/5">
          <div>
            <p className="text-[10px] text-white/30 uppercase font-body">Xứng tầm đầu tư</p>
            <p className="text-xl font-display text-wood-400 font-light">{villa.price}</p>
          </div>
          <button className="text-wood-50 hover:text-wood-400 transition-all font-body text-[10px] tracking-widest flex items-center gap-2 uppercase border-b border-white/10 pb-1">
            Chi tiết
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function VillaDetailModal({ villa, isOpen, onClose }) {
  useEffect(() => {
    if (isOpen && window.lenis) {
      window.lenis.stop();
    } else if (window.lenis) {
      window.lenis.start();
    }
    
    return () => {
      if (window.lenis) window.lenis.start();
    };
  }, [isOpen]);

  if (!isOpen || !villa) return null;

  const handleCTA = () => {
    onClose();
    setTimeout(() => {
      if (window.lenis) {
        window.lenis.scrollTo('#contact');
      } else {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }
    }, 300); // Wait for modal close animation
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      >
        <div className="absolute inset-0 bg-wood-900/95 backdrop-blur-md" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-wood-900 w-full max-w-6xl max-h-[90vh] rounded-[40px] overflow-hidden border border-white/10 shadow-3xl flex flex-col md:flex-row"
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white transition-all shadow-xl"
          >
            <X size={20} />
          </button>

          <div className="md:w-1/2 h-[300px] md:h-auto overflow-hidden relative">
            <img src={villa.image} alt={villa.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-t from-wood-900/60 to-transparent" />
            <div className="absolute bottom-8 left-8">
              <span className="text-wood-400 font-body text-[10px] tracking-[0.4em] uppercase mb-2 block">Dương Hòa Villas</span>
              <h2 className="text-4xl text-white font-display uppercase tracking-widest">{villa.name}</h2>
            </div>
          </div>

          <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto bg-wood-900 mt-[-20px] md:mt-0">
            <div className="inline-block bg-wood-400/20 border border-wood-400/30 px-4 py-1 rounded-full mb-8">
              <span className="text-wood-400 text-[10px] tracking-[0.2em] font-body uppercase">{villa.type}</span>
            </div>

            <div className="grid grid-cols-2 gap-8 mb-12 border-b border-white/5 pb-12">
              <div className="space-y-1">
                <p className="text-white/30 text-[10px] uppercase tracking-widest font-body">Diện tích</p>
                <p className="text-2xl text-white font-display">{villa.area}</p>
              </div>
              <div className="space-y-1">
                <p className="text-white/30 text-[10px] uppercase tracking-widest font-body">Cấu trúc</p>
                <p className="text-2xl text-white font-display">{villa.rooms}</p>
              </div>
              <div className="space-y-1">
                <p className="text-white/30 text-[10px] uppercase tracking-widest font-body">Pháp lý</p>
                <p className="text-xl text-wood-400 font-body uppercase tracking-wider">Sổ đỏ vĩnh viễn</p>
              </div>
              <div className="space-y-1">
                <p className="text-white/30 text-[10px] uppercase tracking-widest font-body">Giá hiện tại</p>
                <p className="text-2xl text-wood-400 font-display">{villa.price}</p>
              </div>
            </div>

            <div className="mb-12">
              <h4 className="text-white/60 text-xs uppercase tracking-[0.2em] mb-6 font-body border-l-2 border-wood-400 pl-4">Đặc quyền sống</h4>
              <p className="text-white/50 font-body leading-relaxed text-sm">
                {villa.description || 'Một di sản truyền đời cho gia chủ tinh hoa, nơi mỗi mét vuông đều toát lên vẻ sang trọng và đẳng cấp.'}
              </p>
            </div>

            <div className="space-y-4 mb-12">
              <h4 className="text-white/60 text-xs uppercase tracking-[0.2em] mb-6 font-body">Trang bị cao cấp</h4>
              <div className="grid grid-cols-2 gap-y-4">
                {(villa.features || ['Hệ thống Smart Home', 'Bể bơi riêng biệt', 'Sân vườn tiểu cảnh', 'Nội thất nhập khẩu Châu Âu']).map(item => (
                  <div key={item} className="flex items-center gap-3 text-white/40 text-[11px] font-body">
                    <Check size={14} className="text-wood-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={handleCTA}
              className="w-full bg-wood-400 hover:bg-wood-500 text-white py-5 rounded-2xl font-body tracking-[0.4em] text-xs uppercase transition-all shadow-xl shadow-wood-400/20 active:scale-95"
            >
              ĐẶT LỊCH THAM QUAN NGAY
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

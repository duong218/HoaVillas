import { motion, useScroll, useTransform } from 'motion/react';
import { MapPin } from 'lucide-react';
import { DISTANCES } from '../data/constants';

export default function LocationSection() {
  const { scrollYProgress } = useScroll();
  const yParallax = useTransform(scrollYProgress, [0.5, 1], [0, -100]);

  return (
    <section id="location" className="py-24 bg-wood-800 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-3 mb-12">
              <span className="h-[1px] w-12 bg-wood-400" />
              <span className="text-wood-400 font-body text-[11px] tracking-[0.3em] uppercase">Vị Thế Độc Tôn</span>
            </div>
            <h2 className="text-5xl md:text-6xl mb-10 font-light leading-tight">
              Tâm Điểm Kinh Đô <br />
              <span className="italic text-wood-400">Ánh Sáng Phía Đông</span>
            </h2>
            <p className="text-white/60 font-body leading-relaxed mb-16 max-w-lg">
              Sở hữu vị trí vàng tại Đa Tốn, Gia Lâm — Dương Hòa Villas hưởng trọn đặc quyền sống kế bên
              "Thành phố Biển Hồ" Vinhomes Ocean Park 1. Một bước chân tới hệ sinh thái tiện ích All-in-one:
              từ đại học VinUni, TechnoPark Tower đến biển hồ nước mặn 6.1ha.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {DISTANCES.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col gap-2 p-6 bg-wood-900 border border-white/5 rounded-2xl hover:border-wood-400/30 transition-all group"
                >
                  <span className="text-2xl mb-2">{item.icon}</span>
                  <span className="text-wood-400 font-body text-[10px] tracking-[0.2em] uppercase">{item.label}</span>
                  <span className="text-wood-50 font-display text-2xl group-hover:translate-x-1 transition-transform">{item.time}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="relative">
            <motion.div
              style={{ y: yParallax }}
              className="aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl relative"
            >
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200"
                alt="Urban Landscape"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 opacity-60"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="w-16 h-16 rounded-full bg-wood-400/20 border border-wood-400 flex items-center justify-center p-2 backdrop-blur-sm"
                >
                  <div className="w-full h-full rounded-full bg-wood-400 flex items-center justify-center shadow-lg">
                    <MapPin size={24} className="text-white" />
                  </div>
                </motion.div>
              </div>
            </motion.div>
            <div className="absolute -bottom-8 -right-8 bg-wood-400 text-wood-900 p-6 rounded-2xl hidden md:block z-10 shadow-2xl">
              <span className="text-[10px] font-body tracking-widest uppercase block mb-1">Tọa độ vàng</span>
              <span className="font-display text-xl leading-tight block">Kế cận Vinhomes <br />Ocean Park, Hà Nội</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

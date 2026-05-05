import { motion } from 'motion/react';
import { Waves, Sparkles, Utensils, Leaf, Home, ShieldCheck, Car, Baby } from 'lucide-react';
import { IMAGES } from '../data/constants';

const amenities = [
  { name: "Hồ Bơi Vô Cực", icon: Waves },
  { name: "Spa & Wellness", icon: Sparkles },
  { name: "Nhà Hàng 5*", icon: Utensils },
  { name: "Vườn Hữu Cơ", icon: Leaf },
  { name: "Club House", icon: Home },
  { name: "An Ninh 24/7", icon: ShieldCheck },
  { name: "Hầm Đỗ Xe", icon: Car },
  { name: "Khu Trẻ Em", icon: Baby },
];

export default function AmenitiesSection() {
  return (
    <section id="amenities" className="bg-wood-800 py-24 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-4xl md:text-5xl text-wood-50 mb-12"
            >
              Tiện Ích Đặc Quyền <br />
              <span className="italic text-wood-300">Cho Cuộc Sống Thượng Lưu</span>
            </motion.h2>

            <div className="grid grid-cols-2 gap-y-12 gap-x-8">
              {amenities.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.05, x: 5 }}
                  className="flex flex-col gap-4 group cursor-default"
                >
                  <item.icon size={32} className="text-wood-400 group-hover:text-wood-300 transition-colors" strokeWidth={1.5} />
                  <span className="text-wood-50 text-sm tracking-widest font-body uppercase">{item.name}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative"
          >
            <img src={IMAGES.pool} alt="Luxury Pool" className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-wood-900/20" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

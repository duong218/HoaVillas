import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/constants';

export default function IntroSection() {
  return (
    <section id="intro" className="py-24 md:py-32 bg-wood-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-3 mb-12">
              <span className="h-[1px] w-12 bg-wood-400" />
              <span className="text-wood-400 font-body text-[11px] tracking-[0.3em] uppercase">Về Chúng Tôi</span>
            </div>
            <h2 className="text-5xl md:text-7xl mb-12 leading-tight">
              Kiến Trúc <br />
              <span className="italic text-wood-400">Giao Thoa</span>
            </h2>
            <div className="space-y-8 text-white/60 font-body leading-relaxed text-lg italic tracking-wide">
              <p>
                Dương Hòa Villas không chỉ là nơi để ở, mà là một di sản kết tinh từ
                những giá trị vượt thời gian. Mỗi căn biệt thự là một nốt nhạc trong bản giao hưởng giữa đại ngàn thông reo.
              </p>
              <div className="not-italic flex flex-col gap-8">
                <p className="text-wood-200/80 leading-relaxed">
                  Lấy cảm hứng từ sự mộc mạc của gỗ và sự vững chãi của đất mẹ,
                  mỗi căn villa là một tác phẩm nội thất độc bản, ôm trọn tầm nhìn
                  vô cực hướng về thung lũng xanh mướt.
                </p>
                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-wood-400 group-hover:text-wood-900 transition-all">
                    <ArrowRight size={20} />
                  </div>
                  <span className="font-body text-xs tracking-widest uppercase text-white/50 group-hover:text-white transition-colors">Tìm hiểu triết lý thiết kế</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="p-12 border border-white/5 bg-white/5 backdrop-blur-sm rounded-tr-[100px]"
          >
            <div className="relative overflow-hidden rounded-tr-[88px] gold-glow">
              <img
                src={IMAGES.villa1}
                alt="Architecture"
                className="w-full h-full object-cover aspect-[4/5] hover:scale-105 transition-transform duration-1000"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

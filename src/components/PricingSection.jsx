import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { PRICING_CARDS, PAYMENT_POLICIES } from '../data/constants';

export default function PricingSection() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date('2025-06-30T23:59:59').getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;
      if (distance < 0) { clearInterval(interval); return; }
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 md:py-32 bg-wood-100 overflow-hidden relative">
      <div className="absolute top-[10%] left-0 w-full overflow-hidden pointer-events-none select-none">
        <span className="font-display text-[25vw] leading-none text-wood-400/5 whitespace-nowrap opacity-50 block text-center">02</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-block text-wood-400 font-body text-[9px] md:text-[11px] tracking-[0.3em] md:tracking-[0.4em] uppercase mb-3 md:mb-4"
          >
            CHÍNH SÁCH THÁNG 6 · 2025
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-6xl text-wood-900 font-light mb-4 md:mb-6"
          >
            Bảng Giá & <span className="italic text-wood-500">Ưu Đãi</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-wood-900/60 font-body text-sm md:text-base max-w-2xl mx-auto leading-relaxed"
          >
            Cơ hội sở hữu villa nghỉ dưỡng với chính sách thanh toán linh hoạt và ưu đãi đặc biệt trong giai đoạn mở bán đầu tiên.
          </motion.p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch mb-16 md:mb-24">
          {PRICING_CARDS.map((card, idx) => (
            <motion.div
              key={card.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15, duration: 0.8 }}
              whileHover={{ y: -8 }}
              className={`relative bg-white rounded-[30px] md:rounded-[40px] p-8 md:p-10 flex flex-col shadow-sm border ${
                card.featured
                  ? 'border-wood-400 ring-4 ring-wood-400/5 md:scale-105 z-20'
                  : 'border-wood-200'
              } transition-all duration-500`}
            >
              {card.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-wood-400 text-white px-6 py-2 rounded-full text-[10px] font-body tracking-[0.3em] uppercase whitespace-nowrap gold-glow">
                  {card.tag}
                </div>
              )}
              {!card.featured && (
                <div className="text-wood-400 font-body text-[10px] tracking-[0.2em] uppercase mb-6">{card.tag}</div>
              )}

              <h3 className="text-xl md:text-2xl font-display text-wood-900 mb-1 md:mb-2 mt-2 md:mt-4">{card.name}</h3>
              <p className="text-wood-900/40 font-body text-[10px] md:text-[11px] uppercase tracking-widest mb-6 md:mb-8">{card.area}</p>

              <div className="mb-6 md:mb-8">
                <p className="text-wood-900/30 line-through text-xs md:text-sm mb-1">{card.originalPrice}</p>
                <div className="flex items-baseline gap-2 md:gap-3 flex-wrap">
                  <p className="text-3xl md:text-4xl font-display text-wood-400">{card.price}</p>
                  <span className={`px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[9px] md:text-[10px] font-body ${card.featured ? 'bg-green-100 text-green-800' : 'bg-wood-100 text-wood-800'}`}>
                    {card.feature}
                  </span>
                </div>
              </div>

              <div className="space-y-3 md:space-y-4 mb-8 md:mb-12 flex-grow">
                {card.points.map((point, pIdx) => (
                  <motion.div
                    key={point}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: (idx * 0.15) + (pIdx * 0.1) }}
                    className="flex items-start gap-3 md:gap-4"
                  >
                    <Check size={16} className="text-wood-400 shrink-0 mt-0.5 md:mt-1" />
                    <span className="text-wood-900/70 text-xs md:text-sm font-body leading-relaxed">{point}</span>
                  </motion.div>
                ))}
              </div>

              <button className={`w-full py-4 md:py-5 rounded-xl md:rounded-2xl font-body tracking-[0.2em] md:tracking-[0.3em] text-[10px] md:text-xs uppercase transition-all ${
                card.featured
                  ? 'bg-wood-400 text-white hover:bg-wood-500 gold-glow'
                  : 'border border-wood-200 text-wood-400 hover:border-wood-400 hover:bg-wood-50'
              }`}>
                {card.cta}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Payment Policy */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {PAYMENT_POLICIES.map((policy, i) => (
            <motion.div
              key={policy.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-sm border border-wood-200/50 hover:shadow-xl transition-shadow duration-500 overflow-hidden relative group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-125 transition-transform duration-700 pointer-events-none">
                <span className="text-6xl">{policy.icon}</span>
              </div>
              <div className="text-2xl mb-4">{policy.icon}</div>
              <h4 className="font-display text-xl text-wood-900 mb-2">{policy.title}</h4>
              <p className="text-wood-900/50 text-xs font-body leading-relaxed">{policy.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

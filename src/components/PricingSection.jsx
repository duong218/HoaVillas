import { motion } from 'motion/react';
import { 
  Check, 
  TrendingDown,
  Star,
} from 'lucide-react';
import { usePricing } from '../hooks/usePricing';

export default function PricingSection() {
  const { data: pricingCards } = usePricing();

  const scrollToContact = () => {
    if (window.lenis) {
      window.lenis.scrollTo('#contact');
    } else {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="py-24 md:py-32 bg-[#F9F7F2] overflow-hidden relative" id="pricing">
      {/* Background Decorative Text */}
      <div className="absolute top-[5%] left-0 w-full overflow-hidden pointer-events-none select-none opacity-[0.025]">
        <span className="font-display text-[35vw] leading-none text-wood-900 whitespace-nowrap block text-center uppercase tracking-tighter">
          Estates
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <header className="max-w-3xl mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="w-12 h-[1px] bg-wood-400" />
            <span className="text-wood-400 font-body text-[10px] md:text-[11px] tracking-[0.4em] uppercase">
              Báo giá & Đặc quyền ưu tiên
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl text-wood-900 font-light mb-8 leading-[1.1] tracking-tight"
          >
            Sở hữu tuyệt tác, <br />
            <span className="italic font-display text-wood-500">Khẳng định vị thế.</span>
          </motion.h2>
        </header>

        {/* ── Pricing Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 items-stretch mb-14 md:mb-20">
          {pricingCards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.12, duration: 0.7 }}
              className={`relative flex flex-col rounded-[28px] overflow-hidden transition-all duration-500 group ${
                card.featured
                  ? 'bg-wood-900 shadow-2xl shadow-wood-900/40 md:scale-[1.04] md:-translate-y-2 z-20'
                  : 'bg-white border-2 border-wood-100 hover:border-wood-300 hover:shadow-2xl hover:shadow-wood-900/10 hover:-translate-y-1'
              }`}
            >
              {/* Featured badge strip */}
              {card.featured && (
                <div className="flex items-center justify-center gap-2 bg-wood-400 text-white py-3 px-6">
                  <Star size={9} className="fill-white" />
                  <span className="text-[9px] font-body tracking-[0.4em] uppercase font-semibold">{card.tag}</span>
                  <Star size={9} className="fill-white" />
                </div>
              )}

              {/* Non-featured tag pill */}
              {!card.featured && card.tag && (
                <div className="px-8 pt-7 pb-0">
                  <span className="inline-block text-[9px] font-body tracking-[0.3em] uppercase px-3 py-1.5 rounded-full bg-wood-50 text-wood-500 border border-wood-100 font-medium">
                    {card.tag}
                  </span>
                </div>
              )}

              <div className={`p-8 md:p-9 flex flex-col flex-grow ${!card.featured && card.tag ? 'pt-5' : ''}`}>
                {/* Name + Area */}
                <div className="mb-7">
                  <h3 className={`text-2xl md:text-3xl font-display leading-tight mb-1.5 ${card.featured ? 'text-white' : 'text-wood-900'}`}>
                    {card.name}
                  </h3>
                  {card.area && (
                    <p className={`font-body text-[10px] uppercase tracking-[0.25em] ${card.featured ? 'text-wood-300/70' : 'text-wood-400/60'}`}>
                      {card.area}
                    </p>
                  )}
                </div>

                {/* Divider */}
                <div className={`w-full h-[1px] mb-7 ${card.featured ? 'bg-white/10' : 'bg-wood-100'}`} />

                {/* Price block */}
                <div className="mb-7">
                  {card.originalPrice && (
                    <p className={`line-through text-sm font-body mb-1 ${card.featured ? 'text-wood-300/50' : 'text-wood-900/30'}`}>
                      {card.originalPrice}
                    </p>
                  )}
                  <div className={`text-4xl md:text-5xl font-display leading-none mb-4 ${card.featured ? 'text-white' : 'text-wood-900'}`}>
                    {card.price}
                  </div>
                  {card.feature && (
                    <div className="flex items-center gap-1.5 w-fit px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100/80">
                      <TrendingDown size={11} />
                      <span className="text-[10px] font-body font-semibold uppercase tracking-wider">{card.feature}</span>
                    </div>
                  )}
                </div>

                {/* Divider */}
                <div className={`w-full h-[1px] mb-7 ${card.featured ? 'bg-white/10' : 'bg-wood-100'}`} />

                {/* Points */}
                {card.points?.length > 0 && (
                  <div className="space-y-3.5 flex-grow mb-9">
                    {card.points.map((point, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-3">
                        <div className={`w-[18px] h-[18px] rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-all duration-400 ${
                          card.featured
                            ? 'bg-wood-400 text-white'
                            : 'bg-wood-900/8 text-wood-900 group-hover:bg-wood-900 group-hover:text-white'
                        }`}>
                          <Check size={9} className="stroke-[3]" />
                        </div>
                        <span className={`text-[13px] font-body leading-relaxed ${card.featured ? 'text-wood-100/65' : 'text-wood-900/60'}`}>
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* CTA Button */}
                <button
                  onClick={scrollToContact}
                  className={`mt-auto w-full py-4 rounded-2xl font-body tracking-[0.25em] text-[11px] uppercase transition-all duration-400 font-medium ${
                    card.featured
                      ? 'bg-wood-400 text-white hover:bg-white hover:text-wood-900'
                      : 'bg-wood-900 text-white hover:bg-wood-400 border border-transparent'
                  }`}
                >
                  {card.cta || 'Tư vấn ngay'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  );
}
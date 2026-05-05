import { useCountUp } from '../hooks/useAnimations';

export default function StatsSection() {
  const { count: villas, elementRef: ref1 } = useCountUp(12);
  const { count: area, elementRef: ref2 } = useCountUp(5000);
  const { count: time, elementRef: ref3 } = useCountUp(30);

  return (
    <section className="py-24 bg-wood-900 overflow-hidden relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[20vw] text-white/5 whitespace-nowrap pointer-events-none select-none">
        DUONG HOA VILLAS
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div ref={ref1} className="text-center space-y-4">
            <h3 className="text-6xl md:text-7xl lg:text-8xl text-wood-400 font-display">
              {villas}<span className="text-3xl">+</span>
            </h3>
            <div className="h-[1px] w-12 bg-wood-500 mx-auto" />
            <p className="text-wood-100 text-sm tracking-[0.3em] font-body uppercase">Villa Cao Cấp</p>
            <p className="text-wood-400/50 text-xs font-body max-w-[200px] mx-auto">Số lượng giới hạn tối ưu hóa sự riêng tư</p>
          </div>

          <div ref={ref2} className="text-center space-y-4 md:border-x border-wood-800/50">
            <h3 className="text-6xl md:text-7xl lg:text-8xl text-wood-400 font-display">
              {area.toLocaleString()}
            </h3>
            <div className="h-[1px] w-12 bg-wood-500 mx-auto" />
            <p className="text-wood-100 text-sm tracking-[0.3em] font-body uppercase">M² Cảnh Quan</p>
            <p className="text-wood-400/50 text-xs font-body max-w-[200px] mx-auto">Mật độ xây dựng dưới 25% diện tích</p>
          </div>

          <div ref={ref3} className="text-center space-y-4">
            <h3 className="text-6xl md:text-7xl lg:text-8xl text-wood-400 font-display">
              {time}
            </h3>
            <div className="h-[1px] w-12 bg-wood-500 mx-auto" />
            <p className="text-wood-100 text-sm tracking-[0.3em] font-body uppercase">Phút Tới Trung Tâm</p>
            <p className="text-wood-400/50 text-xs font-body max-w-[200px] mx-auto">Vị trí đắc địa giao thoa phố và rừng</p>
          </div>
        </div>
      </div>
    </section>
  );
}

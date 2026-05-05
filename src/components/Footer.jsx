import { Facebook, Instagram, Youtube } from 'lucide-react';
import logo from '../public/logo.png';

export default function Footer() {
  return (
    <footer className="bg-wood-900 py-20 relative overflow-hidden">
      {/* Watermark */}
      <div className="absolute top-1/2 left-0 w-full flex justify-center opacity-[0.03] select-none pointer-events-none">
        <span className="font-display text-[15vw] leading-none whitespace-nowrap">DƯƠNG HÒA</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-8 border-b border-white/5 pb-16">
          <div className="col-span-1 flex flex-col items-start gap-8">
            <div className="flex flex-col items-start gap-6">
              <img src={logo} alt="Dương Hòa Villas Logo" className="w-16 h-16 object-contain rounded-full" />
              <div className="flex flex-col items-start gap-0">
                <span className="font-display text-2xl tracking-[0.3em] text-wood-50 leading-none font-light">DƯƠNG HÒA</span>
                <span className="font-body text-[10px] tracking-[0.5em] text-wood-400 mt-1 uppercase">Villas & Resort</span>
              </div>
            </div>
            <p className="text-white/20 font-body text-xs leading-relaxed max-w-xs uppercase tracking-widest">
              Nơi tinh hoa hội tụ. Chuẩn mực sống sang trọng mới giữa đại ngàn.
            </p>
          </div>

          <div>
            <h4 className="text-wood-50 font-display text-xl mb-6">Dự Án</h4>
            <ul className="space-y-4 text-wood-300 text-sm font-body">
              <li><a href="#intro" className="hover:text-wood-400 transition-colors">Về chúng tôi</a></li>
              <li><a href="#" className="hover:text-wood-400 transition-colors">Tài liệu dự án</a></li>
              <li><a href="#" className="hover:text-wood-400 transition-colors">Tiến độ xây dựng</a></li>
              <li><a href="#" className="hover:text-wood-400 transition-colors">Thư viện ảnh</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-wood-50 font-display text-xl mb-6">Pháp Lý</h4>
            <ul className="space-y-4 text-wood-300 text-sm font-body">
              <li><a href="#" className="hover:text-wood-400 transition-colors">Quy hoạch tổng thể</a></li>
              <li><a href="#" className="hover:text-wood-400 transition-colors">Giấy phép xây dựng</a></li>
              <li><a href="#" className="hover:text-wood-400 transition-colors">Chính sách bảo mật</a></li>
              <li><a href="#" className="hover:text-wood-400 transition-colors">Điều khoản sử dụng</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-wood-50 font-display text-xl mb-6">Kết Nối</h4>
            <div className="flex gap-4 mb-8">
              {[
                { icon: Facebook, label: "Facebook" },
                { icon: Instagram, label: "Instagram" },
                { icon: Youtube, label: "Youtube" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-wood-200 hover:bg-wood-400 hover:text-wood-900 transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
            <p className="text-wood-300 text-xs font-body leading-relaxed mb-1 italic">
              Đăng ký nhận thông báo ưu đãi sớm nhất từ chủ đầu tư.
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-wood-300/40 text-[10px] font-body tracking-widest uppercase">
          <p>© 2025 DƯƠNG HÒA VILLAS. BẢO LƯU MỌI QUYỀN.</p>
          <div className="flex gap-8">
            <span>SẢN PHẨM CỦA LUXURY REALTY GROUP</span>
            <span className="hidden md:inline">DESIGNED WITH PASSION</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

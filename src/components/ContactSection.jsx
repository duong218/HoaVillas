import { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, ChevronDown, Shield, CheckCircle, Loader2 } from 'lucide-react';
import { sendLead, isValidPhone, isValidEmail } from '../utils/sendLead';
import { trackEvent } from '../utils/tracking';
import { useVillas } from '../hooks/useVillas';

const PHONE_NUMBER = import.meta.env.VITE_PHONE_NUMBER || '+84-xxx-xxx-xxxx';

export default function ContactSection() {
  const { data: villas } = useVillas();
  
  const villaOptions = [
    ...villas.map(villa => `${villa.name} – ${villa.area.replace(/\s+/g, '')}`),
    'Chưa quyết định',
  ];
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    villaType: '',
    note: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // null | 'loading' | 'success' | 'error'

  /* ─── Validation ─────────────────────────────────── */
  const validate = () => {
    const errs = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = 'Vui lòng nhập họ tên (ít nhất 2 ký tự)';
    } else if (formData.name.trim().length > 32) {
      errs.name = 'Họ tên không được vượt quá 32 ký tự';
    }

    if (!formData.phone.trim()) {
      errs.phone = 'Vui lòng nhập số điện thoại';
    } else if (!isValidPhone(formData.phone)) {
      errs.phone = 'Số điện thoại phải từ 9-11 số hợp lệ';
    }

    if (formData.email && !isValidEmail(formData.email)) {
      errs.email = 'Email không đúng định dạng';
    }

    if (formData.note && formData.note.trim().length > 1000) {
      errs.note = 'Ghi chú không được vượt quá 1000 ký tự';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  /* ─── Submit ─────────────────────────────────────── */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');
    const result = await sendLead({
      ...formData,
      source: 'Contact Section',
    });

    if (result.success) {
      setStatus('success');
      trackEvent.allLead();
      setFormData({ name: '', phone: '', email: '', villaType: '', note: '' });
      setTimeout(() => setStatus(null), 5000);
    } else {
      setStatus('error');
      setErrors({ form: 'Có lỗi xảy ra. Vui lòng thử lại sau.' });
      setTimeout(() => setStatus(null), 4000);
    }
  };

  const inputCls =
    'w-full bg-transparent border-b border-white/10 py-3 md:py-4 px-2 focus:outline-none focus:border-wood-400 font-body text-wood-50 placeholder:text-white/20 transition-all font-light text-base md:text-lg';

  return (
    <section id="contact" className="py-20 md:py-40 bg-wood-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 md:gap-32 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-3 mb-8 md:mb-12">
              <span className="h-[1px] w-12 bg-wood-400" />
              <span className="text-wood-400 font-body text-[10px] md:text-[11px] tracking-[0.3em] uppercase">Kết Nối Đặc Quyền</span>
            </div>
            <h2 className="text-4xl md:text-8xl mb-8 md:mb-12 leading-[1.1] md:leading-[0.9] font-light">
              Sẵn Sàng <br />
              <span className="italic text-wood-400">Khám Phá?</span>
            </h2>
            <p className="text-white/40 font-body text-base md:text-lg mb-10 md:mb-16 leading-relaxed uppercase tracking-wider">
              Dương Hòa Villas là chuẩn mực sống mới cho giới tinh hoa.
              Đừng bỏ lỡ cơ hội sở hữu một phần di sản xanh quý hiếm nhất tại trung tâm mới phía Đông.
            </p>

            <div className="space-y-6 md:space-y-8">
              {[
                { icon: Phone, label: "Hotline 24/7", value: PHONE_NUMBER, href: `tel:${PHONE_NUMBER.replace(/[\s\-]/g, '')}` },
                { icon: Mail, label: "Email liên hệ", value: "contact@duonghoavillas.vn", href: "mailto:contact@duonghoavillas.vn" },
                { icon: MapPin, label: "Vị trí dự án", value: "Đa Tốn, Gia Lâm, Hà Nội" },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex gap-4 md:gap-6 items-start group">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-wood-200 flex items-center justify-center shrink-0 group-hover:border-wood-400 transition-colors">
                    <Icon size={18} className="text-wood-400" />
                  </div>
                  <div>
                    <p className="text-wood-400 text-[9px] md:text-[10px] tracking-widest uppercase mb-1">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        onClick={() => trackEvent.allContact()}
                        className="text-wood-800 font-body text-lg md:text-xl hover:text-wood-400 transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-wood-800 font-body text-lg md:text-xl">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-xl p-8 md:p-16 rounded-[30px] md:rounded-[40px] border border-white/10 gold-glow relative z-10 shadow-2xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6 md:space-y-10">
              {/* Name */}
              <div className="space-y-3 md:space-y-4">
                <label className="text-[10px] tracking-[0.3em] font-body text-wood-400 uppercase block">Họ và tên *</label>
                <input
                  type="text"
                  required
                  maxLength={32}
                  placeholder="Quý danh của bạn"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`${inputCls} ${errors.name ? 'border-red-500/60' : ''}`}
                />
                {errors.name && <p className="text-red-400 text-[11px] font-body mt-0.5">{errors.name}</p>}
              </div>

              {/* Phone & Email Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div className="space-y-3 md:space-y-4">
                  <label className="text-[10px] tracking-[0.3em] font-body text-wood-400 uppercase block">Điện thoại *</label>
                  <input
                    type="tel"
                    required
                    maxLength={15}
                    placeholder="VD: 09xx xxx xxx"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`${inputCls} ${errors.phone ? 'border-red-500/60' : ''}`}
                  />
                  {errors.phone && <p className="text-red-400 text-[11px] font-body mt-0.5">{errors.phone}</p>}
                </div>
                
                <div className="space-y-3 md:space-y-4">
                  <label className="text-[10px] tracking-[0.3em] font-body text-wood-400 uppercase block">Email (Tùy chọn)</label>
                  <input
                    type="email"
                    placeholder="VD: name@domain.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`${inputCls} ${errors.email ? 'border-red-500/60' : ''}`}
                  />
                  {errors.email && <p className="text-red-400 text-[11px] font-body mt-0.5">{errors.email}</p>}
                </div>
              </div>


              {/* Villa Type */}
              <div className="space-y-3 md:space-y-4">
                <label className="text-[10px] tracking-[0.3em] font-body text-wood-400 uppercase block">Loại villa quan tâm</label>
                <div className="relative">
                  <select
                    value={formData.villaType}
                    onChange={(e) => setFormData({ ...formData, villaType: e.target.value })}
                    className={`${inputCls} appearance-none cursor-pointer`}
                  >
                    <option value="" className="bg-wood-900">Chọn loại villa</option>
                    {villaOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-wood-900">{opt}</option>
                    ))}
                  </select>
                  <ChevronDown size={16} className="absolute right-2 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
                </div>
              </div>

              {/* Note */}
              <div className="space-y-3 md:space-y-4">
                <label className="text-[10px] tracking-[0.3em] font-body text-wood-400 uppercase block">Ghi chú (tùy chọn)</label>
                <textarea
                  rows={3}
                  maxLength={1000}
                  placeholder="Bạn muốn tìm hiểu thêm về..."
                  value={formData.note}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  className={`${inputCls} resize-none ${errors.note ? 'border-red-500/60' : ''}`}
                />
                {errors.note && <p className="text-red-400 text-[11px] font-body mt-0.5">{errors.note}</p>}
              </div>

              {/* Error */}
              {errors.form && <p className="text-red-400 text-xs font-body text-center">{errors.form}</p>}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'loading'}
                className={`w-full py-6 rounded-full font-body tracking-[0.3em] text-[10px] uppercase transition-all gold-glow hover:-translate-y-1 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 ${
                  status === 'success'
                    ? 'bg-green-600 text-white'
                    : 'bg-wood-400 text-white hover:bg-wood-500'
                }`}
              >
                {status === 'loading' && <Loader2 size={14} className="animate-spin" />}
                {status === 'success'
                  ? '✅ ĐÃ GỬI YÊU CẦU THÀNH CÔNG'
                  : status === 'loading'
                  ? 'ĐANG GỬI...'
                  : 'NHẬN TÀI LIỆU DỰ ÁN'}
              </button>

              {/* Trust badge */}
              <p className="flex items-center justify-center gap-1.5 text-white/25 text-[10px] font-body tracking-wider">
                <Shield size={10} />
                Thông tin được bảo mật tuyệt đối
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

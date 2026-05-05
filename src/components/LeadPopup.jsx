import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Gift, Shield, ChevronDown, CheckCircle } from 'lucide-react';
import { sendLead, isValidPhone, isValidEmail } from '../utils/sendLead';
import { trackEvent } from '../utils/tracking';
import { useVillas } from '../hooks/useVillas';

export default function LeadPopup() {
  const { data: villas } = useVillas();

  const villaOptions = [
    ...villas.map(villa => `${villa.name} – ${villa.area.replace(/\s+/g, '')}`),
    'Chưa quyết định',
  ];
  const [open, setOpen] = useState(false);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    villaType: '',
  });

  const wasShown = () => sessionStorage.getItem('popupShown') === 'true';
  const markShown = () => sessionStorage.setItem('popupShown', 'true');

  /* ─── Trigger A: Exit Intent ─────────────────────── */
  useEffect(() => {
    const handleMouseLeave = (e) => {
      if (e.clientY <= 0 && !wasShown() && !open) {
        setOpen(true);
        markShown();
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [open]);

  /* ─── Trigger B: Time Delay (45s) ────────────────── */
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!wasShown() && !open) {
        setOpen(true);
        markShown();
      }
    }, 45_000);
    return () => clearTimeout(timer);
  }, [open]);

  /* ─── Close handler ──────────────────────────────── */
  const handleClose = useCallback(() => {
    setOpen(false);
    markShown();
  }, []);

  /* ─── Validation ─────────────────────────────────── */
  const validate = () => {
    const errs = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      errs.name = 'Vui lòng nhập họ tên (ít nhất 2 ký tự)';
    } else if (form.name.trim().length > 32) {
      errs.name = 'Họ tên không được vượt quá 32 ký tự';
    }

    if (!form.phone.trim()) {
      errs.phone = 'Vui lòng nhập số điện thoại';
    } else if (!isValidPhone(form.phone)) {
      errs.phone = 'Số điện thoại phải từ 9-11 số hợp lệ';
    }

    if (form.email && !isValidEmail(form.email)) {
      errs.email = 'Email không đúng định dạng';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  /* ─── Submit ─────────────────────────────────────── */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    const result = await sendLead({
      ...form,
      source: 'Popup – Ưu đãi độc quyền',
    });
    setLoading(false);

    if (result.success) {
      setSuccess(true);
      trackEvent.allLead();
      setTimeout(() => {
        setOpen(false);
        setSuccess(false);
        setForm({ name: '', phone: '', email: '', villaType: '' });
      }, 3000);
    } else {
      setErrors({ form: 'Có lỗi xảy ra. Vui lòng thử lại sau.' });
    }
  };

  const inputCls =
    'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 font-body text-sm text-wood-50 placeholder:text-white/25 focus:outline-none focus:border-wood-400 focus:ring-1 focus:ring-wood-400/30 transition-all';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="popup-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && handleClose()}
        >
          <motion.div
            key="popup-modal"
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', damping: 22, stiffness: 280 }}
            className="relative w-full max-w-md bg-wood-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
          >
            {/* Close button */}
            <button
              onClick={handleClose}
              aria-label="Đóng popup"
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/40 backdrop-blur flex items-center justify-center text-white/60 hover:text-white hover:bg-black/60 transition-colors"
            >
              <X size={16} />
            </button>

            {/* Hero image */}
            <div className="relative h-44 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80"
                alt="Villa nghỉ dưỡng"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-wood-900 via-wood-900/40 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5">
                <div className="inline-flex items-center gap-2 bg-wood-400/20 border border-wood-400/40 px-3 py-1 rounded-full mb-2">
                  <Gift size={12} className="text-wood-400" />
                  <span className="text-wood-400 text-[10px] font-body tracking-wider uppercase">
                    Ưu đãi có hạn
                  </span>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="px-6 pb-6 pt-4">
              <AnimatePresence mode="wait">
                {success ? (
                  /* ─── Success State ─────────────────── */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-8"
                  >
                    <div className="w-16 h-16 mx-auto rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                      <CheckCircle size={32} className="text-green-400" />
                    </div>
                    <h3 className="font-display text-2xl text-wood-50 mb-2">
                      Cảm ơn bạn!
                    </h3>
                    <p className="text-white/50 font-body text-sm">
                      Chuyên viên sẽ liên hệ trong 30 phút.
                    </p>
                  </motion.div>
                ) : (
                  /* ─── Form State ────────────────────── */
                  <motion.div key="form" exit={{ opacity: 0 }}>
                    <h3 className="font-display text-2xl text-wood-50 mb-1">
                      🎁 Nhận Ưu Đãi Độc Quyền
                    </h3>
                    <p className="text-white/40 font-body text-xs mb-5 leading-relaxed">
                      Tặng ngay bộ tài liệu dự án + báo giá chi tiết qua Zalo
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-3.5">
                      {/* Name */}
                      <div>
                        <input
                          type="text"
                          maxLength={32}
                          placeholder="Họ và tên *"
                          value={form.name}
                          onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                          }
                          className={`${inputCls} ${errors.name ? 'border-red-500/60' : ''}`}
                        />
                        {errors.name && (
                          <p className="text-red-400 text-[11px] font-body mt-1 ml-1">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Phone */}
                      <div>
                        <input
                          type="tel"
                          maxLength={15}
                          placeholder="Số điện thoại *"
                          value={form.phone}
                          onChange={(e) =>
                            setForm({ ...form, phone: e.target.value })
                          }
                          className={`${inputCls} ${errors.phone ? 'border-red-500/60' : ''}`}
                        />
                        {errors.phone && (
                          <p className="text-red-400 text-[11px] font-body mt-1 ml-1">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <input
                          type="email"
                          placeholder="Email (Tùy chọn)"
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                          className={`${inputCls} ${errors.email ? 'border-red-500/60' : ''}`}
                        />
                        {errors.email && (
                          <p className="text-red-400 text-[11px] font-body mt-1 ml-1">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      {/* Villa Type */}
                      <div className="relative">
                        <select
                          value={form.villaType}
                          onChange={(e) =>
                            setForm({ ...form, villaType: e.target.value })
                          }
                          className={`${inputCls} appearance-none cursor-pointer`}
                        >
                          <option value="" className="bg-wood-900">
                            Loại villa quan tâm
                          </option>
                          {villaOptions.map((opt) => (
                            <option key={opt} value={opt} className="bg-wood-900">
                              {opt}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={16}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none"
                        />
                      </div>

                      {/* Error */}
                      {errors.form && (
                        <p className="text-red-400 text-xs font-body text-center">
                          {errors.form}
                        </p>
                      )}

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 rounded-xl bg-gradient-to-r from-wood-400 to-wood-500 hover:from-wood-500 hover:to-wood-400 text-white font-body text-xs tracking-[0.2em] uppercase transition-all hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed gold-glow"
                      >
                        {loading ? 'Đang gửi...' : 'NHẬN ƯU ĐÃI NGAY'}
                      </button>

                      {/* Trust badge */}
                      <p className="flex items-center justify-center gap-1.5 text-white/30 text-[10px] font-body">
                        <Shield size={10} />
                        Thông tin được bảo mật tuyệt đối
                      </p>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

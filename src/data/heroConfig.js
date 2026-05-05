/**
 * ╔══════════════════════════════════════════════════════════╗
 * ║  HERO SECTION CONFIG                                    ║
 * ║  Chỉnh sửa nội dung & video tại đây.                    ║
 * ║  Không cần sửa code component.                          ║
 * ╚══════════════════════════════════════════════════════════╝
 */

// ─── Video Dự Án ─────────────────────────────────────────
// Thay link video phía dưới. Hỗ trợ .mp4 hoặc URL bất kỳ.
// Dùng nhiều source để fallback (nếu source 1 lỗi → chạy source 2).
export const HERO_VIDEO = {
  sources: [
    {
      src: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-villa-with-a-pool-in-daytime-48487-large.mp4',
      type: 'video/mp4',
    },
    {
      src: 'https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4',
      type: 'video/mp4',
    },
  ],
  // Ảnh hiện khi video chưa load xong
  fallbackImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1800',
};

// ─── Nút "XEM PHIM DỰ ÁN" ──────────────────────────────
// Đổi link video YouTube / Vimeo / hoặc bất kỳ URL nào.
// Nếu để null → ẩn nút.
export const PROJECT_VIDEO_URL = 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID';

// ─── Nội dung Hero ───────────────────────────────────────
export const HERO_CONTENT = {
  badge: 'Dự Án Mới · 2025',
  heading: {
    line1: 'Nơi Thiên Nhiên',
    highlight: 'Trở Thành',
    line2: 'Ngôi Nhà',
  },
  description:
    'Dương Hòa Villas — không gian sống nghỉ dưỡng cao cấp hòa quyện giữa rừng thông đại ngàn, kiến tạo chuẩn mực sống sang trọng mới.',
  ctaButton: 'KHÁM PHÁ BỘ SƯU TẬP',
  videoButton: 'XEM PHIM DỰ ÁN',
};

// ─── Stats dưới cùng Hero ────────────────────────────────
export const HERO_STATS = [
  { value: '12+', label: 'Villa Cao Cấp' },
  { value: '5K+', label: 'M² Cảnh Quan' },
  { value: "30'", label: 'Đến Trung Tâm' },
];

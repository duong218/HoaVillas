/**
 * ╔══════════════════════════════════════════════════════════╗
 * ║  GALLERY CONFIG                                         ║
 * ║  Thay ảnh & caption phần "Khoảnh Khắc Dương Hòa".       ║
 * ║  Không cần sửa code component.                          ║
 * ╚══════════════════════════════════════════════════════════╝
 */

// ─── Tiêu đề Gallery ─────────────────────────────────────
export const GALLERY_HEADING = {
  title: 'Khoảnh Khắc',
  highlight: 'Dương Hòa',
  subtitle: 'Khám phá không gian sống từ mọi góc nhìn',
};

// ─── Ảnh Gallery ──────────────────────────────────────────
// Layout cố định: 4 ô grid (2 cột × 2 hàng + 1 ô rộng).
// Chỉ cần thay src & alt.
//
// Bố cục grid:
// ┌──────────────┬────────┬────────┐
// │              │  img2  │  img3  │
// │    img1      ├────────┴────────┤
// │  (featured)  │      img4       │
// └──────────────┴─────────────────┘
export const GALLERY_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200',
    alt: 'Toàn cảnh khu đô thị',
    // featured = ô lớn bên trái (col-span-2, row-span-2)
    featured: true,
  },
  {
    src: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=900',
    alt: 'Nội thất phòng khách',
    featured: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1200',
    alt: 'Hồ bơi riêng biệt',
    featured: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200',
    alt: 'Thiên nhiên xung quanh',
    // bottom = ô rộng dưới cùng (col-span-2)
    bottom: true,
  },
];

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
    src: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=3840&q=80',
    alt: 'Biệt thự đương đại – Kiến trúc đô thị hiện đại',
    featured: true,
  },
  {
    src: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=3840&q=80',
    alt: 'Villa Hillside – Tầm nhìn panorama núi rừng',
    featured: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=3840&q=80',
    alt: 'Hồ bơi vô cực – Tiện ích đặc quyền 5 sao',
    featured: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1464146072230-91cabc968266?auto=format&fit=crop&w=3840&q=80',
    alt: 'Khuôn viên xanh – Di sản sống giữa đại ngàn',
    bottom: true,
  },
  {
    src: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=3840&q=80',
    alt: 'Glass House – Thiết kế kính tràn Panorama',
    featured: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=3840&q=80',
    alt: 'Classical Estate – Phong cách tân cổ điển quý tộc',
    featured: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=3840&q=80',
    alt: 'Nội thất Master – Đẳng cấp từ vật liệu tự nhiên',
    featured: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=3840&q=80',
    alt: 'Night View – Vẻ đẹp lung linh về đêm',
    featured: false,
  },
  {
    src: 'https://png.pngtree.com/background/20230621/original/pngtree-contemporary-villa-with-pool-and-garden-a-striking-3d-rendering-picture-image_3894164.jpg',
    alt: 'Zen Garden – Khoảng lặng bình yên tâm hồn',
    featured: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=3840&q=80',
    alt: 'Minimalist Living – Sự tinh giản sang trọng',
    featured: false,
  },
];

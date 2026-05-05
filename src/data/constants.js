/**
 * ╔══════════════════════════════════════════════════════════╗
 * ║  CONSTANTS — Dữ liệu chung của dự án                    ║
 * ║                                                         ║
 * ║  📌 Sửa nội dung villa: mảng VILLAS phía dưới.           ║
 * ║  📌 Sửa ảnh: đối tượng IMAGES phía trên.                 ║
 * ║  📌 Sửa giá: mảng PRICING_CARDS.                         ║
 * ║  📌 Sửa testimonials: mảng TESTIMONIALS.                 ║
 * ╚══════════════════════════════════════════════════════════╝
 */

// ─── ẢNH DỰ ÁN ──────────────────────────────────────────
// Thay link ảnh tại đây. Dùng ảnh tối thiểu 900px width.
export const IMAGES = {
  villa1:    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900",
  villa2:    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900",
  villa3:    "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=900",
  pool:      "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1200",
  interior:  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=900",
  landscape: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200",
  nature:    "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200",
  aerial:    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1400",
};

// ─── NAVIGATION ──────────────────────────────────────────
export const NAV_LINKS = [
  { name: 'Tổng quan', href: '#intro' },
  { name: 'Tiện ích', href: '#amenities' },
  { name: 'Vị trí', href: '#location' },
  { name: 'Liên hệ', href: '#contact' },
];

// ─── BỘ SƯU TẬP VILLA ──────────────────────────────────
// Mỗi villa gồm: name, type, area, rooms, price, image,
// description (mô tả chi tiết), features (trang bị cao cấp).
// 3 villa đầu hiện mặc định, còn lại ẩn sau nút "Xem thêm".
export const VILLAS = [
  {
    name: "VILLA HORIZON",
    type: "Modern Minimalist",
    area: "350 m²",
    rooms: "3 PN · 3 WC",
    price: "8 Tỷ VNĐ",
    image: IMAGES.villa1,
    description: "Chiêm ngưỡng bình minh trên biển hồ ngay tại ban công. Căn biệt thự được thiết kế theo phong cách kiến trúc tối giản hiện đại, tối ưu ánh sáng tự nhiên và luồng khí tươi.",
    features: ["Hệ thống Smart Home", "Sân vườn tiểu cảnh", "Nội thất nhập khẩu Châu Âu", "Hệ thống an ninh 24/7"],
  },
  {
    name: "VILLA SANCTUARY",
    type: "Resort Living",
    area: "420 m²",
    rooms: "4 PN · 4 WC",
    price: "12 Tỷ VNĐ",
    image: IMAGES.villa2,
    description: "Không gian sống resort giữa lòng thiên nhiên. Thiết kế mở tối đa, mang đến trải nghiệm nghỉ dưỡng 5 sao ngay tại ngôi nhà của bạn.",
    features: ["Hệ thống Smart Home", "Bể bơi riêng 40m²", "Sân vườn tiểu cảnh", "Nội thất nhập khẩu Châu Âu"],
  },
  {
    name: "VILLA ESTATE",
    type: "Private Mansion",
    area: "600 m²",
    rooms: "5 PN + Hồ bơi",
    price: "18 Tỷ VNĐ",
    image: IMAGES.villa3,
    description: "Di sản kiến trúc đương đại dành cho gia chủ tinh hoa. Mỗi mét vuông đều toát lên vẻ sang trọng và đẳng cấp vượt thời gian.",
    features: ["Hệ thống Smart Home", "Bể bơi riêng biệt", "Butler service riêng", "Nội thất thiết kế theo yêu cầu"],
  },
  {
    name: "VILLA LAKESIDE",
    type: "Premium Waterfront",
    area: "450 m²",
    rooms: "4 PN · 5 WC",
    price: "15 Tỷ VNĐ",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900",
    description: "Biệt thự mặt hồ với tầm nhìn panorama tuyệt đẹp. Thức dậy mỗi sáng cùng tiếng sóng vỗ và ánh nắng phản chiếu lung linh.",
    features: ["Hệ thống Smart Home", "Bể bơi riêng biệt", "Sân vườn tiểu cảnh", "View trực diện mặt hồ"],
  },
  {
    name: "VILLA ZENITH",
    type: "Contemporary Art",
    area: "380 m²",
    rooms: "3 PN · 4 WC",
    price: "10 Tỷ VNĐ",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900",
    description: "Tuyệt tác nghệ thuật đương đại — nơi mỗi góc không gian là một bức tranh, mỗi khoảnh khắc là một trải nghiệm thẩm mỹ.",
    features: ["Hệ thống Smart Home", "Phòng studio sáng tạo", "Nội thất nhập khẩu Châu Âu", "Hệ thống âm thanh B&O"],
  },
  {
    name: "VILLA SERENITY",
    type: "Tropical Modern",
    area: "520 m²",
    rooms: "5 PN · 6 WC",
    price: "20 Tỷ VNĐ",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
    description: "Villa nhiệt đới hiện đại với vườn cây xanh mát bao quanh. Kiến trúc xanh tích hợp năng lượng mặt trời và hệ thống thu nước mưa.",
    features: ["Hệ thống Smart Home", "Bể bơi riêng biệt", "Sân vườn nhiệt đới", "Năng lượng mặt trời tích hợp"],
  },
  {
    name: "VILLA PANORAMA",
    type: "Mountain View",
    area: "410 m²",
    rooms: "4 PN · 4 WC",
    price: "13 Tỷ VNĐ",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900",
    description: "Tầm nhìn 360° ra dãy núi và rừng thông bạt ngàn. Không gian sống hòa quyện thiên nhiên, mang đến sự thanh thản tuyệt đối.",
    features: ["Hệ thống Smart Home", "Sân vườn tiểu cảnh", "Ban công panorama", "Nội thất gỗ tự nhiên"],
  },
  {
    name: "VILLA INFINITY",
    type: "Glass House",
    area: "440 m²",
    rooms: "4 PN · 5 WC",
    price: "16 Tỷ VNĐ",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
    description: "Ngôi nhà kính hiện đại với hệ cửa lùa toàn bộ mặt tiền. Ranh giới giữa trong và ngoài trở nên mờ nhạt, hòa mình cùng thiên nhiên.",
    features: ["Hệ thống Smart Home", "Bể bơi vô cực", "Cửa kính toàn mặt", "Nội thất nhập khẩu Ý"],
  },
];

// ─── BẢNG GIÁ ────────────────────────────────────────────
export const PRICING_CARDS = [
  {
    name: "VILLA HORIZON",
    tag: "Phổ Biến Nhất",
    originalPrice: "10 Tỷ",
    price: "8,5 Tỷ VNĐ",
    feature: "Tiết kiệm 1,5 tỷ",
    area: "350m² | 3PN · 3WC",
    points: [
      "Sổ đỏ lâu dài, sang tên ngay",
      "Nội thất cao cấp bàn giao đầy đủ",
      "Miễn phí quản lý 2 năm đầu",
      "Hỗ trợ vay 70% giá trị",
      "Tặng gói nội thất 200 triệu"
    ],
    cta: "Đăng Ký Ngay",
    featured: false
  },
  {
    name: "VILLA SANCTUARY",
    tag: "🔥 Ưu Đãi Tốt Nhất",
    originalPrice: "15 Tỷ",
    price: "12 Tỷ VNĐ",
    feature: "Tiết kiệm 3 tỷ",
    area: "420m² | 4PN · 4WC",
    points: [
      "Tất cả quyền lợi Villa Horizon",
      "Hồ bơi riêng 40m²",
      "Miễn phí quản lý 3 năm đầu",
      "Ưu tiên chọn vị trí view đẹp nhất",
      "Tặng xe golf cá nhân",
      "Membership Club House trọn đời"
    ],
    cta: "Đăng Ký Ngay",
    featured: true
  },
  {
    name: "VILLA ESTATE",
    tag: "Đỉnh Cao Xa Xỉ",
    originalPrice: "22 Tỷ",
    price: "Liên hệ báo giá",
    feature: "Giá thương lượng",
    area: "600m² | 5PN + Hồ bơi",
    points: [
      "Tất cả quyền lợi Villa Sanctuary",
      "Thiết kế nội thất theo yêu cầu",
      "Butler service riêng",
      "Ưu tiên VIP mọi tiện ích",
      "Chính sách buyback đảm bảo"
    ],
    cta: "Liên Hệ Tư Vấn",
    featured: false
  }
];

// ─── ĐÁNH GIÁ KHÁCH HÀNG ────────────────────────────────
export const TESTIMONIALS = [
  { name: "Mr. Hoàng", role: "Doanh nhân", text: "Không gian sống tuyệt vời, cảm giác như đang ở resort 5 sao mỗi ngày. Dương Hòa Villas thực sự là nơi tái tạo năng lượng hoàn hảo." },
  { name: "Ms. Linh", role: "Nhà đầu tư", text: "Vị trí quá đắc địa, chỉ 2 phút là sang Ocean Park hưởng trọn tiện ích triệu đô mà vẫn giữ được sự riêng tư tuyệt đối." },
  { name: "Anh Tuấn", role: "Kiến trúc sư", text: "Thiết kế hiện đại, tinh tế. Tôi rất hài lòng với chất lượng bàn giao và sự chăm chút trong từng chi tiết nhỏ nhất." },
  { name: "Chị Hạnh", role: "Gia đình cư dân", text: "Gia đình tôi yêu thích sự yên bình ở rừng thông đại ngàn. Các con được lớn lên trong môi trường xanh và an toàn." },
  { name: "Mr. Robert", role: "Khách hàng quốc tế", text: "Một khoản đầu tư xứng đáng cho tương lai. Pháp lý rõ ràng và tiềm năng tăng giá tại khu Đông rất tốt." },
  { name: "Ms. Mai", role: "Nghệ sĩ", text: "Hồ bơi vô cực ngắm bình minh là trải nghiệm không thể quên. Đây là nguồn cảm hứng bất tận cho các tác phẩm của tôi." },
  { name: "Ông Thành", role: "Cựu quản lý cấp cao", text: "Dịch vụ quản lý chuyên nghiệp, an ninh tuyệt đối. Tôi hoàn toàn tin tưởng khi lựa chọn nơi đây để an dưỡng." },
  { name: "Bà Lan", role: "Kinh doanh tự do", text: "Cầu nối hoàn hảo giữa thiên nhiên và cuộc sống hiện đại. Không có nơi nào tại Hà Nội mang lại cảm giác này." },
  { name: "Anh Dũng", role: "CEO công nghệ", text: "Tôi đã tìm kiếm một ngôi nhà thông minh tích hợp trong không gian xanh suốt nhiều năm. Cuối cùng đã tìm thấy tại đây." },
  { name: "Ms. Thảo", role: "Freelancer", text: "Cảm ơn Dương Hòa Villas đã kiến tạo nên một chuẩn mực sống mới. Dịch vụ và tiện ích đều vượt xa mong đợi của tôi." }
];

// ─── KHOẢNG CÁCH DI CHUYỂN ───────────────────────────────
export const DISTANCES = [
  { label: "Biển hồ nước mặn Ocean Park", time: "2 Phút", icon: "🌊" },
  { label: "Vincom Mega Mall & VinUni", time: "5 Phút", icon: "🏛️" },
  { label: "TechnoPark & Tòa tháp văn phòng", time: "5 Phút", icon: "🏢" },
  { label: "Bệnh viện Vinmec Ocean Park", time: "8 Phút", icon: "🏥" },
  { label: "Cầu Vĩnh Tuy / Phố Cổ", time: "20 Phút", icon: "🏮" },
  { label: "Sân bay Nội Bài", time: "40 Phút", icon: "✈️" },
];

// ─── CHÍNH SÁCH THANH TOÁN ──────────────────────────────
export const PAYMENT_POLICIES = [
  {
    title: "Thanh Toán Linh Hoạt",
    desc: "Đặt cọc 10% — Thanh toán 90% theo tiến độ hoặc thanh toán nhanh nhận chiết khấu 3%",
    icon: "💰"
  },
  {
    title: "Hỗ Trợ Vay Ngân Hàng",
    desc: "Đối tác MB Bank, Techcombank, VPBank. Ưu đãi lãi suất 0% trong 12 tháng",
    icon: "🏦"
  },
  {
    title: "Quà Tặng Đặc Biệt",
    desc: "Gói nội thất cao cấp 200–500 triệu và miễn phí quản lý 3 năm đầu",
    icon: "🎁"
  }
];

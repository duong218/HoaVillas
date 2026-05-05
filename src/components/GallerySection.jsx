import { ArrowRight } from 'lucide-react';
import { GALLERY_HEADING, GALLERY_IMAGES } from '../data/galleryConfig';

export default function GallerySection() {
  // Split images by role
  const featured = GALLERY_IMAGES.find((img) => img.featured);
  const small = GALLERY_IMAGES.filter((img) => !img.featured && !img.bottom);
  const bottom = GALLERY_IMAGES.find((img) => img.bottom);

  return (
    <section className="py-24 bg-wood-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">
            {GALLERY_HEADING.title} <span className="italic">{GALLERY_HEADING.highlight}</span>
          </h2>
          <p className="text-wood-400/60 font-body tracking-widest text-xs uppercase">
            {GALLERY_HEADING.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-4 h-[600px] md:h-[800px]">
          {/* Featured — large left */}
          {featured && (
            <div className="col-span-2 row-span-2 overflow-hidden rounded-3xl group">
              <img
                src={featured.src}
                alt={featured.alt}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                loading="lazy"
              />
            </div>
          )}

          {/* Small — top right */}
          {small.map((img, i) => (
            <div key={i} className="col-span-1 row-span-1 overflow-hidden rounded-3xl group">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                loading="lazy"
              />
            </div>
          ))}

          {/* Bottom — wide right */}
          {bottom && (
            <div className="col-span-2 row-span-1 overflow-hidden rounded-3xl group">
              <img
                src={bottom.src}
                alt={bottom.alt}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                loading="lazy"
              />
            </div>
          )}
        </div>

        <div className="mt-12 text-center">
          <button className="text-wood-500 hover:text-wood-800 font-body text-sm tracking-widest flex items-center gap-2 mx-auto group">
            TẤT CẢ HÌNH ẢNH <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}

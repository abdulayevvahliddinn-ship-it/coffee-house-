import { Expand } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/coffeeData';
import { ResilientImage } from './ResilientImage';

interface GallerySectionProps {
  onSelectPhoto: (item: GalleryItem) => void;
}

export function GallerySection({ onSelectPhoto }: GallerySectionProps) {
  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#F8F4EE] text-[#1C1410]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#1C1410]/10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8C6239] mb-3">
              Muhit va mahorat
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1410]">
              COFFEE HOUSE ichkarisida
            </h2>
            <p className="mt-3 text-base text-[#4A352A] leading-relaxed">
              Quyosh nuri tushib turgan shinam zalimiz, kundalik espresso tayyorlash jarayonlari va
              mualliflik ichimliklarimizdan lahzalar.
            </p>
          </div>
          <p className="text-xs sm:text-sm text-[#4A352A]">
            Kattalashtirish uchun istalgan suratni bosing
          </p>
        </div>

        {/* Responsive Architectural Photo Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectPhoto(item)}
              className={`group relative overflow-hidden rounded-lg border border-[#1C1410]/10 bg-[#2D201A] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1410] ${item.spanClass}`}
            >
              <ResilientImage
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                fallbackLabel={item.title}
              />

              {/* Hover Scrim & Caption */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0B09]/90 via-[#0F0B09]/35 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-5">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-[#D7C2AE] mb-1">{item.category}</p>
                    <h3 className="font-serif text-lg font-semibold text-[#F8F4EE]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#E8DDD0]/85 line-clamp-2">{item.caption}</p>
                  </div>
                  <span
                    className="w-8 h-8 rounded-md bg-[#F8F4EE]/15 backdrop-blur-sm text-[#F8F4EE] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

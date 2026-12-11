import { ArrowRight, ShoppingBag } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onExploreMenu: () => void;
  onOrderNow: () => void;
}

export function Hero({ onExploreMenu, onOrderNow }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-[640px] lg:min-h-[760px] flex items-center bg-[#0F0B09] text-[#F8F4EE] overflow-hidden pt-20"
    >
      {/* Background Hero Photography */}
      <div className="absolute inset-0">
        <ResilientImage
          src="/src/assets/images/hero_coffee_bar_1796983148573.jpg"
          alt="COFFEE HOUSE espresso barida barista latte san’atini tayyorlamoqda"
          className="w-full h-full object-cover object-center"
          fallbackLabel="COFFEE HOUSE Qovurish Uyi"
        />
        {/* Measured high-contrast editorial scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0F0B09]/92 via-[#1C1410]/76 to-[#0F0B09]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0F0B09]/80 via-transparent to-[#0F0B09]/40"
          aria-hidden="true"
        />
      </div>

      {/* Main Focal Content */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 sm:px-8 py-20 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#D7C2AE] mb-5">
            Maxsus qovurish uyi · Andijon filiali · Har kuni yangi
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.1] tracking-tight text-[#F8F4EE] mb-6">
            Kuningizni mukammal qahva bilan boshlang
          </h1>

          <p className="text-base sm:text-lg text-[#E8DDD0] leading-relaxed max-w-xl mb-10">
            Mehr va ishtiyoq bilan tayyorlangan yangi damlangan qahva. Har bir finjon yangi
            qovurilgan yagona navli donlardan, buyurtma asosida tayyorlanadi.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreMenu}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold bg-[#D7C2AE] text-[#0F0B09] rounded-md hover:bg-[#EFE7DC] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F4EE]"
            >
              <span>Menyuni ko‘rish</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOrderNow}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#F8F4EE] border border-[#D7C2AE]/50 bg-[#1C1410]/60 backdrop-blur-sm rounded-md hover:bg-[#2D201A] hover:border-[#D7C2AE] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7C2AE]"
            >
              <ShoppingBag className="w-4 h-4 text-[#D7C2AE]" aria-hidden="true" />
              <span>Buyurtma berish</span>
            </button>
          </div>

          {/* Quiet Unboxed Provenance Footer Strip */}
          <div className="mt-14 pt-6 border-t border-[#D7C2AE]/20 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#D7C2AE]">
            <span>100% Yagona navli Arabika</span>
            <span aria-hidden="true" className="text-[#D7C2AE]/40">
              ·
            </span>
            <span>Har 48 soatda qovuriladi</span>
            <span aria-hidden="true" className="text-[#D7C2AE]/40">
              ·
            </span>
            <span>Har kuni 07:30 dan ochiq</span>
          </div>
        </div>
      </div>
    </section>
  );
}

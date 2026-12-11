import { ArrowRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  onLearnMore: () => void;
}

export function AboutSection({ onLearnMore }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#EFE7DC] text-[#1C1410]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Attractive Coffee Shop Interior Image */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] lg:min-h-[480px] rounded-lg overflow-hidden border border-[#1C1410]/10 bg-[#2D201A]">
              <ResilientImage
                src="/src/assets/images/about_cafe_interior_1796983148691.jpg"
                alt="COFFEE HOUSE qahvaxonasining shinam ichki zali va espresso bari"
                className="w-full h-full object-cover"
                fallbackLabel="COFFEE HOUSE Asosiy Zal"
              />
            </div>
          </div>

          {/* Right: Story & Heritage */}
          <div className="lg:col-span-6 flex flex-col justify-center py-2">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8C6239] mb-3">
              Bizning tariximiz · 2018-yildan beri
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1410] mb-6">
              Bizning qahvamiz — bizning ishtiyoqimiz
            </h2>

            <div className="space-y-4 text-base text-[#4A352A] leading-relaxed">
              <p>
                COFFEE HOUSE oddiy bir ishonch bilan boshlangan: haqiqiy qahva shoshqaloqlikni
                yoqtirmaydi. Har tong quyosh chiqishidan oldin qovuruvchi ustalarimiz baland
                tog‘larda yetishtirilgan saralangan donlarni mayin karamel ta’mi va tabiiy hidini
                ochish uchun ehtiyotkorlik bilan qovuradi.
              </p>
              <p>
                Andijondagi bosh zalimizda issiq yong‘oq yog‘ochidan stollar va samimiy
                mehmondo‘stlik sizni bir lahza to‘xtab, dam olishga chorlaydi. Kuchli qo‘sh
                espressodan tortib, sekin damlangan sovuq qahvagacha har bir finjon mehr bilan
                tayyorlanadi.
              </p>
            </div>

            {/* Editorial Key Figures */}
            <div className="mt-8 pt-6 border-t border-[#1C1410]/15 grid grid-cols-3 gap-4">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1410] tabular-nums">
                  14
                </p>
                <p className="mt-1 text-xs text-[#4A352A]">Hamkor fermalar</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1410] tabular-nums">
                  48s
                </p>
                <p className="mt-1 text-xs text-[#4A352A]">Qovurishdan finjongacha</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1410] tabular-nums">
                  93°C
                </p>
                <p className="mt-1 text-xs text-[#4A352A]">Harorat aniqligi</p>
              </div>
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={onLearnMore}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold bg-[#1C1410] text-[#F8F4EE] rounded-md hover:bg-[#2D201A] active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1410]"
              >
                <span>Batafsil ma’lumot</span>
                <ArrowRight className="w-4 h-4 text-[#D7C2AE]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

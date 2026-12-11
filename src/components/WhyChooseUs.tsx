import { Coffee, Award, ShieldCheck, Armchair } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/coffeeData';

const ICONS: Record<string, typeof Coffee> = {
  beans: Coffee,
  baristas: Award,
  quality: ShieldCheck,
  atmosphere: Armchair,
};

export function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-24 bg-[#1C1410] text-[#F8F4EE]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl pb-10 border-b border-[#D7C2AE]/15">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#D7C2AE] mb-3">
            COFFEE HOUSE standarti
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#F8F4EE]">
            Nega aynan biz?
          </h2>
          <p className="mt-3 text-base text-[#E8DDD0]/85 leading-relaxed">
            Har bir qovurish jarayoni, espresso damlash va mehmonlarni kutib olishimizda to‘rtta
            asosiy tamoyilga amal qilamiz.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item) => {
            const Icon = ICONS[item.id] || Coffee;
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between p-6 bg-[#2D201A]/55 border border-[#D7C2AE]/15 rounded-lg transition-colors duration-200 hover:border-[#D7C2AE]/40"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 rounded-md bg-[#1C1410] border border-[#D7C2AE]/20 flex items-center justify-center text-[#D7C2AE]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-serif text-sm text-[#D7C2AE]/70 tabular-nums">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-[#F8F4EE] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#E8DDD0]/80 leading-relaxed">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

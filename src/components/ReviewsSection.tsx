import { Star } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/coffeeData';

export function ReviewsSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#EFE7DC] text-[#1C1410] border-t border-[#1C1410]/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#1C1410]/10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8C6239] mb-3">
              Mehmonlar fikri
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1410]">
              Doimiy mehmonlarimiz e’tirofi
            </h2>
          </div>

          <div className="flex items-center gap-2 text-sm text-[#4A352A]">
            <div className="flex items-center gap-0.5 text-[#8C6239]" aria-label="5 yulduzdan 4.9 ball">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
              ))}
            </div>
            <span className="font-semibold text-[#1C1410] tabular-nums">4.9</span>
            <span aria-hidden="true">·</span>
            <span>640+ Tasdiqlangan sharhlar</span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {CUSTOMER_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between p-7 bg-[#F8F4EE] border border-[#1C1410]/10 rounded-lg transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#8C6239] mb-5"
                  aria-label={`5 dan ${review.rating} yulduz`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" aria-hidden="true" />
                  ))}
                </div>

                <blockquote className="text-base text-[#1C1410] leading-relaxed">
                  “{review.quote}”
                </blockquote>
              </div>

              <div className="mt-8 pt-5 border-t border-[#1C1410]/10 flex items-center gap-3.5">
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center font-serif text-sm font-semibold shrink-0 ${review.accentBg}`}
                  aria-hidden="true"
                >
                  {review.initials}
                </div>

                <div className="min-w-0">
                  <p className="font-semibold text-sm text-[#1C1410] truncate">{review.name}</p>
                  <p className="text-xs text-[#4A352A] truncate">
                    {review.role} · {review.favoriteOrder}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

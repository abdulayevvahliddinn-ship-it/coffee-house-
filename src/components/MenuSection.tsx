import { useState } from 'react';
import { Plus, Minus, Check, ShoppingBag } from 'lucide-react';
import {
  COFFEE_MENU,
  formatUzs,
  type CoffeeProduct,
  type MenuCategory,
} from '../data/coffeeData';
import { ResilientImage } from './ResilientImage';

interface MenuSectionProps {
  cartQuantities: Record<string, number>;
  onAddToCart: (product: CoffeeProduct) => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
}

const CATEGORY_TABS: Array<{ id: MenuCategory; label: string }> = [
  { id: 'all', label: 'Barcha qahvalar' },
  { id: 'espresso', label: 'Sof Espresso' },
  { id: 'milk', label: 'Sutli klassika' },
  { id: 'iced', label: 'Muzli ichimliklar' },
];

function BrewRatioDiagram({ product }: { product: CoffeeProduct }) {
  if (!product.ratioSpecs) return null;

  return (
    <div className="relative h-full min-h-[220px] flex flex-col justify-between bg-[#1C1410] text-[#F8F4EE] p-5 rounded-md border border-[#D7C2AE]/15">
      <div className="flex items-center justify-between gap-2 text-xs text-[#D7C2AE]">
        <span>Tayyorlash nisbati</span>
        <span className="tabular-nums">{product.size}</span>
      </div>

      {/* Cup Cross-Section Visual */}
      <div className="my-4 flex items-center justify-center gap-5">
        <div className="w-24 h-28 rounded-b-2xl border-2 border-[#D7C2AE]/45 overflow-hidden flex flex-col bg-[#0F0B09] shadow-inner shrink-0">
          {product.ratioSpecs.layers.map((layer) => (
            <div
              key={layer.label}
              style={{ height: `${layer.heightPct}%`, backgroundColor: layer.fill }}
              className="w-full border-b border-[#0F0B09]/15 last:border-b-0 transition-transform duration-200"
              title={`${layer.label}: ${layer.volume}`}
            />
          ))}
        </div>

        <div className="space-y-2 text-xs flex-1 min-w-0">
          {product.ratioSpecs.layers.map((layer) => (
            <div key={layer.label} className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-[#E8DDD0] truncate">
                <span
                  className="w-2.5 h-2.5 rounded-xs shrink-0 border border-[#D7C2AE]/30"
                  style={{ backgroundColor: layer.fill }}
                  aria-hidden="true"
                />
                <span className="truncate">{layer.label}</span>
              </span>
              <span className="tabular-nums text-[#D7C2AE] shrink-0">{layer.volume}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-[#D7C2AE]/90 border-t border-[#D7C2AE]/15 pt-2.5">
        {product.ratioSpecs.title}
      </p>
    </div>
  );
}

export function MenuSection({
  cartQuantities,
  onAddToCart,
  onUpdateQuantity,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredItems =
    activeCategory === 'all'
      ? COFFEE_MENU
      : COFFEE_MENU.filter((item) => item.category === activeCategory);

  const photoItems = filteredItems.filter((item) => item.visualType === 'photo');
  const diagramItems = filteredItems.filter((item) => item.visualType === 'diagram');

  const handleAdd = (product: CoffeeProduct) => {
    onAddToCart(product);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 900);
  };

  return (
    <section id="menu" className="py-20 lg:py-28 bg-[#F8F4EE] text-[#1C1410]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-[#1C1410]/10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8C6239] mb-3">
              Saralangan Espresso Bari
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1410]">
              Mashhur qahvalar menyusi
            </h2>
            <p className="mt-3 text-base text-[#4A352A] leading-relaxed">
              Har bir finjon o‘zimizda qovurilgan mavsumiy yagona navli donlardan yangi
              tayyorlanadi.
            </p>
          </div>

          {/* Interactive Segmented Filter Bar */}
          <div
            role="tablist"
            aria-label="Qahva menyusini turkum bo‘yicha saralash"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[#EFE7DC] rounded-lg border border-[#1C1410]/10 self-start md:self-auto"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1410] ${
                    isActive
                      ? 'bg-[#1C1410] text-[#F8F4EE]'
                      : 'text-[#4A352A] hover:text-[#1C1410] hover:bg-[#E8DDD0]/60'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Photography Collection Grid */}
        {photoItems.length > 0 && (
          <div
            className={`mt-12 grid gap-6 lg:gap-8 ${
              photoItems.length === 1
                ? 'grid-cols-1 max-w-md'
                : photoItems.length === 2
                  ? 'grid-cols-1 md:grid-cols-2'
                  : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {photoItems.map((product) => {
              const qty = cartQuantities[product.id] || 0;
              const isJustAdded = justAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col bg-[#EFE7DC]/55 border border-[#1C1410]/10 rounded-lg overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#8C6239]/40"
                >
                  {/* 4:3 Image Container */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#2D201A]">
                    <ResilientImage
                      src={product.image || ''}
                      alt={`COFFEE HOUSE da tayyorlangan ${product.name}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      fallbackLabel={product.name}
                    />
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#4A352A] mb-2">
                        <span>{product.origin}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.size}</span>
                      </div>

                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-serif text-xl font-semibold text-[#1C1410]">
                          {product.name}
                        </h3>
                        <span className="font-sans text-sm font-semibold tabular-nums text-[#1C1410] whitespace-nowrap shrink-0">
                          {formatUzs(product.price)}
                        </span>
                      </div>

                      <p className="mt-2.5 text-sm text-[#4A352A] leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#1C1410]/10 space-y-4">
                      <p className="text-xs text-[#8C6239] font-medium">
                        {product.tastingNotes}
                      </p>

                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => handleAdd(product)}
                          className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#1C1410] text-[#F8F4EE] rounded-md hover:bg-[#2D201A] active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1410]"
                        >
                          {isJustAdded ? (
                            <>
                              <Check className="w-4 h-4 text-[#D7C2AE]" aria-hidden="true" />
                              <span>Savatga qo‘shildi</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-4 h-4 text-[#D7C2AE]" aria-hidden="true" />
                              <span>Savatga qo‘shish</span>
                            </>
                          )}
                        </button>
                      ) : (
                        <div className="flex items-center justify-between gap-2 bg-[#1C1410] text-[#F8F4EE] rounded-md p-1">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, -1)}
                            aria-label={`${product.name} miqdorini kamaytirish`}
                            className="w-10 h-9 inline-flex items-center justify-center rounded hover:bg-[#2D201A] transition-colors cursor-pointer"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="text-sm font-semibold tabular-nums">
                            {qty} ta savatda
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, 1)}
                            aria-label={`${product.name} miqdorini oshirish`}
                            className="w-10 h-9 inline-flex items-center justify-center rounded hover:bg-[#2D201A] transition-colors cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* House Classics Ratio Architecture Cards (Latte & Americano) */}
        {diagramItems.length > 0 && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {diagramItems.map((product) => {
              const qty = cartQuantities[product.id] || 0;
              const isJustAdded = justAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-5 p-5 bg-[#EFE7DC]/55 border border-[#1C1410]/10 rounded-lg transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#8C6239]/40 items-stretch"
                >
                  <div className="sm:col-span-6">
                    <BrewRatioDiagram product={product} />
                  </div>

                  <div className="sm:col-span-6 flex flex-col justify-between py-1">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#4A352A] mb-2">
                        <span>{product.origin}</span>
                        <span aria-hidden="true">·</span>
                        <span>Uy klassikasi</span>
                      </div>

                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-serif text-2xl font-semibold text-[#1C1410]">
                          {product.name}
                        </h3>
                        <span className="font-sans text-base font-semibold tabular-nums text-[#1C1410] whitespace-nowrap shrink-0">
                          {formatUzs(product.price)}
                        </span>
                      </div>

                      <p className="mt-3 text-sm text-[#4A352A] leading-relaxed">
                        {product.description}
                      </p>
                      <p className="mt-3 text-xs text-[#8C6239] font-medium">
                        {product.tastingNotes}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#1C1410]/10">
                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => handleAdd(product)}
                          className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#1C1410] text-[#F8F4EE] rounded-md hover:bg-[#2D201A] active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1410]"
                        >
                          {isJustAdded ? (
                            <>
                              <Check className="w-4 h-4 text-[#D7C2AE]" aria-hidden="true" />
                              <span>Savatga qo‘shildi</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-4 h-4 text-[#D7C2AE]" aria-hidden="true" />
                              <span>Savatga qo‘shish</span>
                            </>
                          )}
                        </button>
                      ) : (
                        <div className="flex items-center justify-between gap-2 bg-[#1C1410] text-[#F8F4EE] rounded-md p-1">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, -1)}
                            aria-label={`${product.name} miqdorini kamaytirish`}
                            className="w-10 h-9 inline-flex items-center justify-center rounded hover:bg-[#2D201A] transition-colors cursor-pointer"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="text-sm font-semibold tabular-nums">
                            {qty} ta savatda
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, 1)}
                            aria-label={`${product.name} miqdorini oshirish`}
                            className="w-10 h-9 inline-flex items-center justify-center rounded hover:bg-[#2D201A] transition-colors cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

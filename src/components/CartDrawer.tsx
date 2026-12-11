import { useEffect, useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2, ArrowRight } from 'lucide-react';
import { COFFEE_MENU, formatUzs, type CoffeeProduct } from '../data/coffeeData';

export interface CartItem {
  product: CoffeeProduct;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onAddToCart: (product: CoffeeProduct) => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

const PICKUP_WINDOWS = ['Hozir (10 daq)', '20 daqiqada', '45 daqiqada'];

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onAddToCart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [pickupTime, setPickupTime] = useState(PICKUP_WINDOWS[0]);
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    total: number;
    pickup: string;
    itemCount: number;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const total = subtotal;
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    const orderNumber = `CH-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrder({
      orderNumber,
      total,
      pickup: pickupTime,
      itemCount: totalCount,
    });
    onClearCart();
  };

  const handleClose = () => {
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0F0B09]/70 backdrop-blur-xs transition-opacity"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-md bg-[#F8F4EE] text-[#1C1410] h-full flex flex-col border-l border-[#1C1410]/15 shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#1C1410]/10 flex items-center justify-between gap-4 bg-[#EFE7DC]/70">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#8C6239]" aria-hidden="true" />
            <h2 id="cart-drawer-title" className="font-serif text-xl font-semibold text-[#1C1410]">
              Sizning buyurtmangiz
            </h2>
            {totalCount > 0 && (
              <span className="text-xs font-semibold text-[#4A352A] tabular-nums">
                · {totalCount} finjon
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Savatni yopish"
            className="w-10 h-10 rounded-md flex items-center justify-center text-[#4A352A] hover:text-[#1C1410] hover:bg-[#E8DDD0] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {confirmedOrder ? (
            <div className="py-10 text-center space-y-5">
              <div className="w-14 h-14 rounded-full bg-[#1C1410] text-[#D7C2AE] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8C6239]">
                  Buyurtma tasdiqlandi
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#1C1410] mt-1">
                  Buyurtma #{confirmedOrder.orderNumber}
                </h3>
              </div>
              <p className="text-sm text-[#4A352A] leading-relaxed max-w-xs mx-auto">
                Baristalarimiz {confirmedOrder.itemCount} ta ichimligingizni{' '}
                <span className="font-semibold text-[#1C1410]">{confirmedOrder.pickup}</span>{' '}
                olib ketishingiz uchun tayyorlashmoqda.
              </p>

              <div className="p-4 bg-[#EFE7DC] border border-[#1C1410]/10 rounded-lg text-sm flex items-center justify-between">
                <span className="text-[#4A352A]">To‘lanadigan summa</span>
                <span className="font-semibold text-[#1C1410] tabular-nums">
                  {formatUzs(confirmedOrder.total)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  onClose();
                }}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#1C1410] text-[#F8F4EE] rounded-md hover:bg-[#2D201A] transition-colors cursor-pointer"
              >
                <span>Tayyor</span>
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="space-y-6">
              <div className="py-6 text-center border-b border-[#1C1410]/10">
                <p className="font-serif text-xl font-semibold text-[#1C1410]">
                  Savatingiz hozircha bo‘sh
                </p>
                <p className="mt-2 text-sm text-[#4A352A]">
                  Quyidagi mashhur qahvalardan birini tezkor qo‘shing yoki menyudan tanlang.
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8C6239]">
                  Tezkor qo‘shish
                </p>
                {COFFEE_MENU.map((coffee) => (
                  <div
                    key={coffee.id}
                    className="flex items-center justify-between gap-3 p-3.5 bg-[#EFE7DC]/60 border border-[#1C1410]/10 rounded-md"
                  >
                    <div className="min-w-0">
                      <p className="font-serif text-base font-semibold text-[#1C1410] truncate">
                        {coffee.name}
                      </p>
                      <p className="text-xs text-[#4A352A] tabular-nums">
                        {formatUzs(coffee.price)} · {coffee.size}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onAddToCart(coffee)}
                      className="px-3.5 py-2 text-xs font-semibold bg-[#1C1410] text-[#F8F4EE] rounded-md hover:bg-[#2D201A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      + Qo‘shish
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="p-4 bg-[#EFE7DC]/55 border border-[#1C1410]/10 rounded-lg flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-serif text-lg font-semibold text-[#1C1410] truncate">
                        {product.name}
                      </h3>
                      <p className="text-xs text-[#4A352A] mt-0.5">
                        {product.origin} ·{' '}
                        <span className="tabular-nums">{formatUzs(product.price)}</span> / dona
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(product.id)}
                      aria-label={`${product.name} ni buyurtmadan o‘chirish`}
                      className="p-1.5 text-[#4A352A] hover:text-[#991B1B] rounded transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#1C1410]/10">
                    <div className="inline-flex items-center gap-1 bg-[#F8F4EE] border border-[#1C1410]/15 rounded-md p-0.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(product.id, -1)}
                        aria-label={`${product.name} miqdorini kamaytirish`}
                        className="w-8 h-8 flex items-center justify-center text-[#1C1410] hover:bg-[#EFE7DC] rounded transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(product.id, 1)}
                        aria-label={`${product.name} miqdorini oshirish`}
                        className="w-8 h-8 flex items-center justify-center text-[#1C1410] hover:bg-[#EFE7DC] rounded transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="text-sm font-semibold text-[#1C1410] tabular-nums">
                      {formatUzs(product.price * quantity)}
                    </span>
                  </div>
                </div>
              ))}

              {/* Pickup Window Selector */}
              <div className="pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8C6239] mb-2.5">
                  Olib ketish vaqti
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {PICKUP_WINDOWS.map((slot) => {
                    const active = pickupTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setPickupTime(slot)}
                        className={`px-2.5 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1C1410] text-[#F8F4EE] border-[#1C1410]'
                            : 'bg-[#F8F4EE] text-[#4A352A] border-[#1C1410]/15 hover:border-[#8C6239]'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Totals & Checkout */}
        {items.length > 0 && !confirmedOrder && (
          <div className="px-6 py-5 border-t border-[#1C1410]/15 bg-[#EFE7DC]/80 space-y-4">
            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#4A352A]">
                <dt>Oraliq summa</dt>
                <dd className="tabular-nums">{formatUzs(subtotal)}</dd>
              </div>
              <div className="flex justify-between text-[#4A352A]">
                <dt>Qadoqlash va xizmat</dt>
                <dd>Bepul</dd>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#1C1410] pt-2 border-t border-[#1C1410]/10">
                <dt>Jami summa</dt>
                <dd className="tabular-nums">{formatUzs(total)}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#1C1410] text-[#F8F4EE] rounded-md hover:bg-[#2D201A] active:scale-[0.98] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1410]"
            >
              <span>Buyurtmani rasmiylashtirish</span>
              <ArrowRight className="w-4 h-4 text-[#D7C2AE]" aria-hidden="true" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Bosh sahifa', href: '#home' },
  { label: 'Menyu', href: '#menu' },
  { label: 'Biz haqimizda', href: '#about' },
  { label: 'Galereya', href: '#gallery' },
  { label: 'Aloqa', href: '#contact' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#0F0B09]/95 backdrop-blur-md border-b border-[#D7C2AE]/15'
          : 'bg-[#0F0B09]/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="font-serif text-lg sm:text-xl font-semibold tracking-[0.06em] text-[#F8F4EE] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7C2AE]"
        >
          COFFEE HOUSE
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Asosiy navigatsiya" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.href);
              }}
              className="relative py-1 text-sm font-medium text-[#E8DDD0] hover:text-[#F8F4EE] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-[#D7C2AE] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7C2AE]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#D7C2AE] text-[#0F0B09] rounded-md hover:bg-[#EFE7DC] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F4EE]"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>Buyurtma berish</span>
            {cartCount > 0 && (
              <span className="tabular-nums pl-1.5 border-l border-[#0F0B09]/25 font-bold">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F8F4EE] hover:bg-[#2D201A] rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7C2AE]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobil navigatsiya"
          className="md:hidden bg-[#0F0B09] border-t border-[#D7C2AE]/15 px-5 py-5 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.href);
              }}
              className="flex items-center min-h-[44px] px-3 text-base font-medium text-[#E8DDD0] hover:text-[#F8F4EE] hover:bg-[#1C1410] rounded-md transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

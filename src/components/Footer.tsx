import { Instagram, Facebook, Twitter } from 'lucide-react';
import { CAFE_INFO } from '../data/coffeeData';

const FOOTER_LINKS = [
  { label: 'Bosh sahifa', href: '#home' },
  { label: 'Menyu', href: '#menu' },
  { label: 'Biz haqimizda', href: '#about' },
  { label: 'Galereya', href: '#gallery' },
  { label: 'Aloqa', href: '#contact' },
];

export function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0F0B09] text-[#E8DDD0] border-t border-[#D7C2AE]/15">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#D7C2AE]/15">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#home');
              }}
              className="font-serif text-2xl font-semibold tracking-[0.06em] text-[#F8F4EE]"
            >
              COFFEE HOUSE
            </a>
            <p className="mt-4 text-sm text-[#E8DDD0]/75 leading-relaxed max-w-sm">
              Kundalik marosimlar, yagona navli qahva mahorati va samimiy mehmondo‘stlikka
              bag‘ishlangan maxsus qovurish uyi va shinam qahvaxona.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D7C2AE] mb-4">
              Bo‘limlar
            </p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-[#E8DDD0]/80 hover:text-[#F8F4EE] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D7C2AE] mb-4">
              Bog‘lanish
            </p>
            <p className="text-sm text-[#E8DDD0]/80">{CAFE_INFO.address}</p>
            <p className="mt-1 text-sm text-[#E8DDD0]/80 tabular-nums">{CAFE_INFO.phone}</p>

            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="COFFEE HOUSE Instagram sahifasi"
                className="w-10 h-10 rounded-md border border-[#D7C2AE]/20 flex items-center justify-center text-[#D7C2AE] hover:bg-[#1C1410] hover:text-[#F8F4EE] transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="COFFEE HOUSE Facebook sahifasi"
                className="w-10 h-10 rounded-md border border-[#D7C2AE]/20 flex items-center justify-center text-[#D7C2AE] hover:bg-[#1C1410] hover:text-[#F8F4EE] transition-colors"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="COFFEE HOUSE X sahifasi"
                className="w-10 h-10 rounded-md border border-[#D7C2AE]/20 flex items-center justify-center text-[#D7C2AE] hover:bg-[#1C1410] hover:text-[#F8F4EE] transition-colors"
              >
                <Twitter className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D7C2AE]/70">
          <p>© {new Date().getFullYear()} COFFEE HOUSE Qovurish Uyi. Barcha huquqlar himoyalangan.</p>
          <p>Andijonda yangi qovuriladi · Har kuni 07:30 dan xizmatda</p>
        </div>
      </div>
    </footer>
  );
}

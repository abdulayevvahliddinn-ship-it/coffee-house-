import { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';

interface StoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExploreMenu: () => void;
}

const ROASTERY_CHAPTERS = [
  {
    step: '01. To‘g‘ridan-to‘g‘ri hosil tanlovi',
    detail:
      'Biz Efiopiya, Kolumbiya, Gvatemala va Keniyadagi oilaviy tog‘ fermalari bilan bevosita hamkorlik qilib, eng sara yashil donlarni xarid qilamiz.',
  },
  {
    step: '02. Kichik partiyalarda qovurish',
    detail:
      'Har bir mikro-lot 12 kilogrammlik barabanli qovurgichda qo‘lda nazorat ostida qovurilib, shirin karamel va gul hidlarini saqlash uchun 48 soat tindiriladi.',
  },
  {
    step: '03. Aniq ekstraksiya san’ati',
    detail:
      'Baristalarimiz 93°C haroratdagi minerallashgan suv va 9 bar bosim uyg‘unligida har tong barqaror va mayin krema hosil qiladi.',
  },
];

export function StoryModal({ isOpen, onClose, onExploreMenu }: StoryModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="story-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#0F0B09]/75 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-2xl bg-[#F8F4EE] text-[#1C1410] rounded-lg border border-[#1C1410]/15 shadow-2xl overflow-hidden">
        <div className="px-6 sm:px-8 py-5 bg-[#1C1410] text-[#F8F4EE] flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D7C2AE]">
              COFFEE HOUSE Qovurish Mahorati
            </p>
            <h3 id="story-modal-title" className="font-serif text-2xl font-semibold mt-0.5">
              Hosildan tonggi finjongacha
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Hikoya oynasini yopish"
            className="w-10 h-10 rounded-md flex items-center justify-center text-[#D7C2AE] hover:text-[#F8F4EE] hover:bg-[#2D201A] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-base text-[#4A352A] leading-relaxed">
            2018-yilda tashkil etilgan COFFEE HOUSE haqiqiy qahva bir vaqtning o‘zida ham samimiy,
            ham mukammal bo‘lishi kerak degan g‘oya asosida yaratilgan.
          </p>

          <div className="space-y-4">
            {ROASTERY_CHAPTERS.map((chapter) => (
              <div
                key={chapter.step}
                className="p-4 bg-[#EFE7DC]/70 border border-[#1C1410]/10 rounded-md"
              >
                <h4 className="font-serif text-base font-semibold text-[#1C1410]">
                  {chapter.step}
                </h4>
                <p className="mt-1.5 text-sm text-[#4A352A] leading-relaxed">{chapter.detail}</p>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-medium text-[#4A352A] hover:text-[#1C1410] transition-colors cursor-pointer"
            >
              Yopish
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onExploreMenu();
              }}
              className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold bg-[#1C1410] text-[#F8F4EE] rounded-md hover:bg-[#2D201A] transition-colors cursor-pointer"
            >
              <span>Menyuni ko‘rish</span>
              <ArrowRight className="w-4 h-4 text-[#D7C2AE]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

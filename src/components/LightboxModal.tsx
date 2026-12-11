import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { type GalleryItem } from '../data/coffeeData';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  item: GalleryItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function LightboxModal({ item, onClose, onPrev, onNext }: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div
        className="fixed inset-0 bg-[#0F0B09]/90 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-4xl bg-[#1C1410] text-[#F8F4EE] rounded-lg border border-[#D7C2AE]/20 overflow-hidden shadow-2xl">
        <div className="relative aspect-[16/10] bg-[#0F0B09]">
          <ResilientImage
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
            fallbackLabel={item.title}
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Suratni yopish"
            className="absolute top-4 right-4 w-10 h-10 rounded-md bg-[#0F0B09]/80 border border-[#D7C2AE]/25 text-[#F8F4EE] flex items-center justify-center hover:bg-[#2D201A] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onPrev}
            aria-label="Oldingi surat"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-md bg-[#0F0B09]/80 border border-[#D7C2AE]/25 text-[#F8F4EE] flex items-center justify-center hover:bg-[#2D201A] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Keyingi surat"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-md bg-[#0F0B09]/80 border border-[#D7C2AE]/25 text-[#F8F4EE] flex items-center justify-center hover:bg-[#2D201A] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#D7C2AE]/15">
          <div>
            <p className="text-xs font-medium text-[#D7C2AE]">{item.category}</p>
            <h3 className="font-serif text-xl font-semibold text-[#F8F4EE]">{item.title}</h3>
          </div>
          <p className="text-sm text-[#E8DDD0]/85">{item.caption}</p>
        </div>
      </div>
    </div>
  );
}

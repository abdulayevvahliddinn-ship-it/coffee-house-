import { useState, type FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Plus,
  Minus,
  RotateCcw,
  ExternalLink,
  Coffee,
} from 'lucide-react';
import { CAFE_INFO } from '../data/coffeeData';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const LANDMARKS = [
  {
    id: 'flagship',
    name: 'COFFEE HOUSE Asosiy Zal',
    detail: 'Andijon shahri, Yangi bozor, Leninskiy ko‘chasi',
    x: 52,
    y: 50,
    isPrimary: true,
  },
  {
    id: 'bozor',
    name: 'Yangi bozor markazi',
    detail: 'Piyoda 2 daqiqalik masofa',
    x: 78,
    y: 34,
    isPrimary: false,
  },
  {
    id: 'park',
    name: 'Alisher Navoiy bog‘i',
    detail: 'G‘arbiy tomondan 5 daqiqa piyoda',
    x: 22,
    y: 66,
    isPrimary: false,
  },
];

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const [mapZoom, setMapZoom] = useState(1);
  const [selectedLandmarkId, setSelectedLandmarkId] = useState('flagship');

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Iltimos, to‘liq ismingizni kiriting (kamida 2 ta harf).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      nextErrors.email = 'Iltimos, to‘g‘ri elektron pochta manzilini kiriting.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Xabar matni kamida 10 ta belgidan iborat bo‘lishi kerak.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  const selectedLandmark =
    LANDMARKS.find((l) => l.id === selectedLandmarkId) || LANDMARKS[0];

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#F8F4EE] text-[#1C1410]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl pb-10 border-b border-[#1C1410]/10">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8C6239] mb-3">
            Tashrif va murojaatlar
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1410]">
            Bizni toping yoki xabar yuboring
          </h2>
          <p className="mt-3 text-base text-[#4A352A] leading-relaxed">
            Stol band qilish, ulgurji don buyurtmalari yoki tonggi qahva uchun bosh zalimizga
            tashrif buyuring.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Validated Contact Form */}
          <div className="lg:col-span-6 bg-[#EFE7DC]/55 border border-[#1C1410]/10 rounded-lg p-6 sm:p-8 flex flex-col justify-between">
            {submitted ? (
              <div className="my-auto py-8 text-center">
                <div className="w-12 h-12 rounded-full bg-[#1C1410] text-[#D7C2AE] flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#1C1410] mb-2">
                  Xabaringiz qabul qilindi
                </h3>
                <p className="text-sm text-[#4A352A] max-w-md mx-auto leading-relaxed mb-6">
                  Rahmat, <span className="font-semibold text-[#1C1410]">{name}</span>.
                  Jamoamiz tez orada{' '}
                  <span className="font-semibold text-[#1C1410]">{email}</span> manziliga javob
                  yo‘llaydi.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold bg-[#1C1410] text-[#F8F4EE] rounded-md hover:bg-[#2D201A] transition-colors cursor-pointer"
                >
                  Yana xabar yuborish
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#1C1410] mb-1">
                    Baristalarimizga yozing
                  </h3>
                  <p className="text-sm text-[#4A352A]">
                    Maxsus tadbirlar, don buyurtmalari yoki savollar uchun.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#1C1410] mb-1.5"
                  >
                    Ismingiz
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Madina Karimova"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`w-full min-h-[44px] px-4 py-2.5 text-sm bg-[#F8F4EE] text-[#1C1410] placeholder:text-[#4A352A]/50 border rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-[#8C6239] ${
                      errors.name ? 'border-[#991B1B]' : 'border-[#1C1410]/20'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#991B1B]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#1C1410] mb-1.5"
                  >
                    Elektron pochta
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="madina@pochta.uz"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`w-full min-h-[44px] px-4 py-2.5 text-sm bg-[#F8F4EE] text-[#1C1410] placeholder:text-[#4A352A]/50 border rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-[#8C6239] ${
                      errors.email ? 'border-[#991B1B]' : 'border-[#1C1410]/20'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#991B1B]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#1C1410] mb-1.5"
                  >
                    Xabar matni
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Qanday savolingiz bor yoki qachon tashrif buyurmoqchisiz..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`w-full px-4 py-3 text-sm bg-[#F8F4EE] text-[#1C1410] placeholder:text-[#4A352A]/50 border rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-[#8C6239] ${
                      errors.message ? 'border-[#991B1B]' : 'border-[#1C1410]/20'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#991B1B]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#1C1410] text-[#F8F4EE] rounded-md hover:bg-[#2D201A] active:scale-[0.98] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1410]"
                >
                  <Send className="w-4 h-4 text-[#D7C2AE]" aria-hidden="true" />
                  <span>Xabar yuborish</span>
                </button>
              </form>
            )}
          </div>

          {/* Right: Cafe Details + Interactive Location Map */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            {/* Address, Phone, Hours */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 p-6 bg-[#EFE7DC]/55 border border-[#1C1410]/10 rounded-lg">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#8C6239] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#8C6239]">
                      Manzil
                    </p>
                    <p className="mt-1 text-sm text-[#1C1410] leading-snug">
                      {CAFE_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#8C6239] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#8C6239]">
                      Telefon
                    </p>
                    <a
                      href="tel:+998742254590"
                      className="mt-1 inline-block text-sm text-[#1C1410] hover:text-[#8C6239] transition-colors tabular-nums"
                    >
                      {CAFE_INFO.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#8C6239] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="w-full">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8C6239] mb-1.5">
                    Ish vaqti
                  </p>
                  <dl className="space-y-1 text-sm">
                    {CAFE_INFO.hours.map((row) => (
                      <div key={row.day} className="flex justify-between gap-2">
                        <dt className="text-[#4A352A]">{row.day}</dt>
                        <dd className="font-medium text-[#1C1410] tabular-nums">{row.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            {/* Interactive Location Map Section */}
            <div className="flex-1 min-h-[290px] bg-[#1C1410] text-[#F8F4EE] border border-[#1C1410]/15 rounded-lg overflow-hidden flex flex-col justify-between">
              <div className="relative flex-1 min-h-[220px] overflow-hidden bg-[#16100C]">
                <div
                  className="w-full h-full transition-transform duration-200 origin-center"
                  style={{ transform: `scale(${mapZoom})` }}
                >
                  <svg
                    viewBox="0 0 600 320"
                    className="w-full h-full object-cover"
                    aria-label="COFFEE HOUSE manzili atrofidagi ko‘chalar xaritasi"
                  >
                    <rect width="600" height="320" fill="#18110D" />
                    <rect x="40" y="26" width="140" height="82" rx="4" fill="#231914" />
                    <rect x="210" y="26" width="160" height="82" rx="4" fill="#231914" />
                    <rect x="400" y="26" width="160" height="82" rx="4" fill="#231914" />
                    <rect x="40" y="138" width="140" height="84" rx="4" fill="#231914" />
                    <rect x="210" y="138" width="160" height="84" rx="4" fill="#291D17" />
                    <rect x="400" y="138" width="160" height="84" rx="4" fill="#231914" />
                    <rect x="40" y="248" width="140" height="52" rx="4" fill="#231914" />
                    <rect x="210" y="248" width="160" height="52" rx="4" fill="#231914" />
                    <rect x="400" y="248" width="160" height="52" rx="4" fill="#231914" />

                    <rect x="42" y="190" width="90" height="32" rx="3" fill="#2D3122" opacity="0.7" />

                    <line x1="0" y1="124" x2="600" y2="124" stroke="#4A352A" strokeWidth="10" />
                    <line x1="0" y1="236" x2="600" y2="236" stroke="#3A271E" strokeWidth="8" />
                    <line x1="195" y1="0" x2="195" y2="320" stroke="#3A271E" strokeWidth="8" />
                    <line x1="385" y1="0" x2="385" y2="320" stroke="#4A352A" strokeWidth="10" />

                    <text
                      x="220"
                      y="128"
                      fill="#D7C2AE"
                      opacity="0.7"
                      fontSize="10"
                      fontFamily="sans-serif"
                    >
                      LENINSKIY KO‘CHASI
                    </text>
                    <text
                      x="230"
                      y="240"
                      fill="#D7C2AE"
                      opacity="0.55"
                      fontSize="9"
                      fontFamily="sans-serif"
                    >
                      YANGI BOZOR YO‘LI
                    </text>
                  </svg>

                  {/* Interactive Landmark Pins */}
                  {LANDMARKS.map((lm) => {
                    const isSelected = lm.id === selectedLandmarkId;
                    return (
                      <button
                        key={lm.id}
                        type="button"
                        onClick={() => setSelectedLandmarkId(lm.id)}
                        style={{ left: `${lm.x}%`, top: `${lm.y}%` }}
                        aria-label={`${lm.name} nuqtasini tanlash`}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F4EE] ${
                          isSelected ? 'scale-110 z-20' : 'hover:scale-105 z-10'
                        }`}
                      >
                        {lm.isPrimary ? (
                          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#D7C2AE] text-[#0F0B09] shadow-lg font-semibold text-xs whitespace-nowrap">
                            <Coffee className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>COFFEE HOUSE</span>
                          </div>
                        ) : (
                          <div
                            className={`w-7 h-7 rounded-full border flex items-center justify-center text-xs font-semibold shadow-md ${
                              isSelected
                                ? 'bg-[#F8F4EE] text-[#0F0B09] border-[#D7C2AE]'
                                : 'bg-[#2D201A] text-[#D7C2AE] border-[#D7C2AE]/40'
                            }`}
                          >
                            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Map Zoom Controls */}
                <div className="absolute top-3 right-3 flex flex-col gap-1 z-30">
                  <button
                    type="button"
                    onClick={() => setMapZoom((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))))}
                    aria-label="Xaritani yaqinlashtirish"
                    className="w-9 h-9 rounded-md bg-[#0F0B09]/90 border border-[#D7C2AE]/25 text-[#F8F4EE] flex items-center justify-center hover:bg-[#2D201A] transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
                    aria-label="Xaritani uzoqlashtirish"
                    className="w-9 h-9 rounded-md bg-[#0F0B09]/90 border border-[#D7C2AE]/25 text-[#F8F4EE] flex items-center justify-center hover:bg-[#2D201A] transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMapZoom(1);
                      setSelectedLandmarkId('flagship');
                    }}
                    aria-label="Xaritani tiklash"
                    className="w-9 h-9 rounded-md bg-[#0F0B09]/90 border border-[#D7C2AE]/25 text-[#F8F4EE] flex items-center justify-center hover:bg-[#2D201A] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Selected Pin Footer Bar */}
              <div className="px-5 py-3.5 bg-[#0F0B09] border-t border-[#D7C2AE]/15 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#F8F4EE] truncate">
                    {selectedLandmark.name}
                  </p>
                  <p className="text-xs text-[#D7C2AE] truncate">{selectedLandmark.detail}</p>
                </div>
                <a
                  href="https://maps.google.com/?q=Andijon+Yangi+bozor+Uzbekistan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D7C2AE] hover:text-[#F8F4EE] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Yo‘nalish</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

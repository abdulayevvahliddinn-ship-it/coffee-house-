export type MenuCategory = 'all' | 'espresso' | 'milk' | 'iced';

export interface CoffeeProduct {
  id: string;
  name: string;
  price: number;
  category: Exclude<MenuCategory, 'all'>;
  origin: string;
  size: string;
  description: string;
  tastingNotes: string;
  image?: string;
  visualType: 'photo' | 'diagram';
  ratioSpecs?: {
    title: string;
    layers: Array<{ label: string; volume: string; heightPct: number; fill: string; textColor: string }>;
  };
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  spanClass: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  initials: string;
  role: string;
  rating: number;
  quote: string;
  favoriteOrder: string;
  accentBg: string;
}

export function formatUzs(amount: number): string {
  const formatted = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${formatted} so‘m`;
}

export const COFFEE_MENU: CoffeeProduct[] = [
  {
    id: 'espresso',
    name: 'Espresso',
    price: 38000,
    category: 'espresso',
    origin: 'Efiopiya Yirgacheffe',
    size: '60 ml Qo‘sh porsiya',
    description:
      'Oltinrang findiq kremasi va iliq qora kakao ta’mi bilan ajralib turadigan quyuq, xushbo‘y qo‘sh ekstraksiya.',
    tastingNotes: 'Qora kakao · Qovurilgan findiq · Bergamot',
    image: '/src/assets/images/menu_espresso_1796983151006.jpg',
    visualType: 'photo',
  },
  {
    id: 'cappuccino',
    name: 'Kapuchino',
    price: 56000,
    category: 'milk',
    origin: 'Kolumbiya Huila',
    size: '180 ml Klassik finjon',
    description:
      'Muvozanatli qo‘sh ristretto ustiga tushirilgan mayin sut ko‘pigi va ustiga sepilgan tabiiy kakao.',
    tastingNotes: 'Qovurilgan bodom · Karamel · Ipakdek qaymoq',
    image: '/src/assets/images/menu_cappuccino_1796983154295.jpg',
    visualType: 'photo',
  },
  {
    id: 'mocha',
    name: 'Mokka',
    price: 63000,
    category: 'milk',
    origin: 'Gvatemala Antigua',
    size: '240 ml Shisha bokal',
    description:
      '70% Belgiya qora shokoladi ganashi va bug‘da isitilgan tabiiy sut bilan uyg‘unlashgan yagona navli espresso.',
    tastingNotes: 'Belgiya qora shokoladi · Shirin shinni · Ziravor',
    image: '/src/assets/images/menu_mocha_1796983151686.jpg',
    visualType: 'photo',
  },
  {
    id: 'iced-coffee',
    name: 'Muzli qahva',
    price: 56000,
    category: 'iced',
    origin: 'Keniya AA aralashmasi',
    size: '350 ml Baland bokal',
    description:
      '18 soat davomida sekin damlangan sovuq qahva, tiniq muz bo‘laklari va sovutilgan shirin qaymoq chiziqlari.',
    tastingNotes: 'Qora smorodina · Jigarrang shakar · Tetik ta’m',
    image: '/src/assets/images/menu_iced_coffee_1796983151636.jpg',
    visualType: 'photo',
  },
  {
    id: 'latte',
    name: 'Latte',
    price: 50000,
    category: 'milk',
    origin: 'Braziliya Cerrado',
    size: '280 ml Baland finjon',
    description:
      'Yumshoq qo‘sh espresso ustiga quyilgan mayin bug‘langan sut — tong uchun tabiiy shirin va sokin tanlov.',
    tastingNotes: 'Mayin sut · Yong‘oq nugasi · Yumshoq qovurish',
    visualType: 'diagram',
    ratioSpecs: {
      title: '1 : 4 Espresso va bug‘langan sut nisbati',
      layers: [
        { label: 'Mayin mikroko‘pik', volume: '30 ml', heightPct: 18, fill: '#F8F4EE', textColor: '#1C1410' },
        { label: 'Bug‘langan sut', volume: '190 ml', heightPct: 54, fill: '#E8DDD0', textColor: '#1C1410' },
        { label: 'Qo‘sh espresso', volume: '60 ml', heightPct: 28, fill: '#3A271E', textColor: '#F8F4EE' },
      ],
    },
  },
  {
    id: 'americano',
    name: 'Amerikano',
    price: 44000,
    category: 'espresso',
    origin: 'Kosta-Rika Tarrazú',
    size: '260 ml Uzun qora qahva',
    description:
      'Toza buloq suvi ustiga ehtiyotkorlik bilan quyilgan xushbo‘y qo‘sh espresso — tiniq ta’m va mayin krema.',
    tastingNotes: 'Qovurilgan yong‘oq · Sitrus hidi · Tiniq ta’m',
    visualType: 'diagram',
    ratioSpecs: {
      title: '1 : 3.3 Espresso va toza suv nisbati',
      layers: [
        { label: 'Oltinrang krema', volume: '15 ml', heightPct: 14, fill: '#C49A6C', textColor: '#0F0B09' },
        { label: 'Qo‘sh espresso', volume: '60 ml', heightPct: 30, fill: '#2D201A', textColor: '#F8F4EE' },
        { label: '92°C Filtrlangan suv', volume: '185 ml', heightPct: 56, fill: '#5D4334', textColor: '#F8F4EE' },
      ],
    },
  },
];

export const WHY_CHOOSE_US = [
  {
    id: 'beans',
    number: '01',
    title: 'Yangi qovurilgan donlar',
    description:
      'Yuqori tog‘li hududlardan keltirilgan saralangan Arabika donlari eng yorqin hidni saqlash uchun har 48 soatda kichik partiyalarda qovuriladi.',
  },
  {
    id: 'baristas',
    number: '02',
    title: 'Tajribali baristalar',
    description:
      'Xalqaro SCA sertifikatiga ega mutaxassislarimiz har tong maydalash darajasi, suv tarkibi va ekstraksiya vaqtini aniq sozlaydi.',
  },
  {
    id: 'quality',
    number: '03',
    title: 'Yuqori sifat',
    description:
      '100% kuzatiladigan fermalar hosili, tabiiy sut mahsulotlari va sun’iy qo‘shimchalarsiz uy sharoitida tayyorlangan shokolad ganashi.',
  },
  {
    id: 'atmosphere',
    number: '04',
    title: 'Shinam muhit',
    description:
      'Issiq yong‘oq yog‘ochidan stollar, yumshoq chiroqlar va diqqatni jamlash yoki samimiy suhbatlar uchun yaratilgan sokin muhit.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Tonggi bar jarayoni',
    category: 'Espresso bari',
    caption: 'Soat 07:30 da birinchi mehmonlar uchun qo‘lda quyilayotgan mayin latte san’ati.',
    image: '/src/assets/images/hero_coffee_bar_1796983148573.jpg',
    spanClass: 'md:col-span-2 md:row-span-2 aspect-[16/10] md:aspect-auto',
  },
  {
    id: 'gal-2',
    title: 'Shinam yog‘och zal',
    category: 'Qahvaxona interyeri',
    caption: 'Charm o‘rindiqlar va keng derazalardan tushuvchi tonggi quyosh nuri.',
    image: '/src/assets/images/about_cafe_interior_1796983148691.jpg',
    spanClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-3',
    title: 'Yagona navli krema',
    category: 'Ekstraksiya',
    caption: 'Mat qora finjonda 28 soniyada tayyorlangan Efiopiya Yirgacheffe espressosi.',
    image: '/src/assets/images/menu_espresso_1796983151006.jpg',
    spanClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-4',
    title: 'Sopol idishdagi rozetta',
    category: 'Latte mahorati',
    caption: 'Qo‘lda yasalgan sopol finjon va ipakdek ko‘pirtirilgan sut uyg‘unligi.',
    image: '/src/assets/images/menu_cappuccino_1796983154295.jpg',
    spanClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-5',
    title: 'Belgiya shokoladli Mokka',
    category: 'Mualliflik ichimliklari',
    caption: 'Issiq espresso va sut bilan aralashgan haqiqiy qora shokolad ganashi.',
    image: '/src/assets/images/menu_mocha_1796983151686.jpg',
    spanClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-6',
    title: 'Sovuq ekstraksiya',
    category: 'Mavsumiy ichimlik',
    caption: 'Tiniq muz va shirin qaymoq bilan sekin damlangan muzli qahva.',
    image: '/src/assets/images/menu_iced_coffee_1796983151636.jpg',
    spanClass: 'md:col-span-2 aspect-[16/9] md:aspect-[21/9]',
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Madina Karimova',
    initials: 'MK',
    role: 'Arxitektor va dizayner',
    rating: 5,
    quote:
      'Har tong ishdan oldin albatta shu yerning Kapuchinosidan ichaman. Sut ko‘pigi har safar birdek mayin, yorug‘ va sokin zal esa haqiqiy ilhom maskani.',
    favoriteOrder: 'Kapuchino va yangi kruassan',
    accentBg: 'bg-[#2D201A] text-[#F8F4EE]',
  },
  {
    id: 'rev-2',
    name: 'Jasur Alimov',
    initials: 'JA',
    role: 'Fotograf',
    rating: 5,
    quote:
      'Espressoning haqiqiy ixlosmandi sifatida aytamanki, achchiqliksiz va tabiiy findiq shirinligiga ega bunday shotni kamdan-kam uchratasiz.',
    favoriteOrder: 'Qo‘sh Espresso',
    accentBg: 'bg-[#4A352A] text-[#F8F4EE]',
  },
  {
    id: 'rev-3',
    name: 'Nilufar Rustamova',
    initials: 'NR',
    role: 'Muharrir va noshir',
    rating: 5,
    quote:
      'Belgiya qora shokoladli Mokka va Muzli qahvasi betakror. Har bir ho‘plamda yangi qovurilgan donlarning toza ta’mini his qilasiz.',
    favoriteOrder: 'Belgiya Mokkasi',
    accentBg: 'bg-[#8C6239] text-[#F8F4EE]',
  },
];

export const CAFE_INFO = {
  address: 'Andijon shahri, Yangi bozor, Leninskiy ko‘chasi',
  phone: '+998 (74) 225-45-90',
  email: 'hello@coffeehouse.uz',
  hours: [
    { day: 'Dush – Juma', time: '07:30 – 22:00' },
    { day: 'Shanba', time: '08:00 – 23:00' },
    { day: 'Yakshanba', time: '08:30 – 22:00' },
  ],
};

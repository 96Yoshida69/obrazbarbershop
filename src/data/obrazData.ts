import {
  type BarbershopInfo,
  type BarberItem,
  type ServiceCategory,
  type ServiceItem,
} from "../types/barbershop";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tag: "Зал" | "Стрижки" | "Детали";
  span?: "featured" | "tall" | "wide";
}

export const BARBERSHOP_INFO: BarbershopInfo = {
  brandName: "OBRAZ",
  subLabel: "БАРБЕРШОП",
  city: "Тирасполь",
  address: "Улица Луначарского, 24a, город Тирасполь",
  bookingUrl: "https://obrazbarbershop.altegio.me",
  logoUrl: "/images/gallery/logotype.png",
  currency: "руб.",
};

export const SERVICE_CATEGORY_LABELS: Record<ServiceCategory, string> = {
  haircuts: "Стрижки",
  beard: "Борода",
  extras: "Дополнительно",
  camouflage: "Камуфлирование",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "mens-cut",
    title: "Мужская стрижка",
    duration: "около 1 ч",
    category: "haircuts",
  },
  {
    id: "kids-cut",
    title: "Детская стрижка (до 10 лет)",
    duration: "около 1 ч",
    category: "haircuts",
  },
  {
    id: "long-scissors",
    title: "Удлиненная стрижка ножницами",
    duration: "около 1 ч",
    category: "haircuts",
  },
  {
    id: "combo",
    title: "Комплекс (стрижка + борода)",
    duration: "примерно 1ч 30 мин",
    category: "haircuts",
  },
  {
    id: "head-shave",
    title: "Бритье головы (триммер + шейвер)",
    duration: "около 30 мин",
    category: "haircuts",
  },
  {
    id: "styling",
    title: "Укладка",
    duration: "около 15 мин",
    category: "haircuts",
  },
  {
    id: "beard-trim",
    title: "Оформление бороды",
    duration: "около 30 мин",
    category: "beard",
  },
  {
    id: "face-shave",
    title: "Бритье лица (триммер + шейвер)",
    duration: "около 30 мин",
    category: "beard",
  },
  {
    id: "ears",
    title: "Удаление волос из ушей",
    duration: "около 5 мин",
    category: "extras",
  },
  {
    id: "nose",
    title: "Удаление волос из носа",
    duration: "около 5 мин",
    category: "extras",
  },
  {
    id: "camo-head",
    title: "Камуфляж головы",
    duration: "около 30 мин",
    category: "camouflage",
  },
  {
    id: "camo-beard",
    title: "Камуфляж бороды",
    duration: "около 30 мин",
    category: "camouflage",
  },
];

export const BARBERS: BarberItem[] = [
  {
    id: "daniil",
    name: "Даниил",
    role: "Барбер",
    rating: 5.0,
    reviewsCount: 4,
    photo: "/images/gallery/daniil.png",
    bookingUrl:
      "https://obrazbarbershop.altegio.me/company/1366749/personal/select-services?o=m3074035",
  },
  {
    id: "artem",
    name: "Артём",
    role: "Барбер",
    rating: 5.0,
    reviewsCount: 46,
    photo: "/images/gallery/artem.png",
    bookingUrl:
      "https://obrazbarbershop.altegio.me/company/1366749/personal/select-services?o=m3047463",
  },
  {
    id: "yaroslav",
    name: "Ярослав",
    role: "Бренд-барбер",
    rating: 5.0,
    reviewsCount: 71,
    photo: "/images/gallery/yaroslav.png",
    bookingUrl:
      "https://obrazbarbershop.altegio.me/company/1366749/personal/select-services?o=m3045890",
    isPreferred: true,
  },
  {
    id: "dmitry",
    name: "Дмитрий",
    role: "Барбер",
    rating: 5.0,
    reviewsCount: 3,
    photo: "/images/gallery/dmitriy.png",
    bookingUrl:
      "https://obrazbarbershop.altegio.me/company/1366749/personal/select-services?o=m3113314",
    isUnavailable: true,
    unavailableNote: "В отпуске",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "1",
    src: "/images/gallery/zal-12.jpg",
    alt: "Рабочее место и свет в зале OBRAZ",
    caption: "Главное кресло и свет",
    tag: "Зал",
    span: "featured",
  },
  {
    id: "2",
    src: "/images/gallery/zal-2.jpg",
    alt: "Чистый фейд",
    caption: "Плавный фейд",
    tag: "Стрижки",
    span: "tall",
  },
  {
    id: "3",
    src: "/images/gallery/zal-11.jpg",
    alt: "Оформление бороды",
    caption: "Геометрия бороды",
    tag: "Стрижки",
  },
  {
    id: "4",
    src: "/images/gallery/main-photo.jpg",
    alt: "Инструменты барбера",
    caption: "Инструмент и стайлинг",
    tag: "Детали",
  },
  {
    id: "5",
    src: "/images/gallery/zal-8.jpg",
    alt: "Текстурная стрижка",
    caption: "Текстура на затылке",
    tag: "Стрижки",
    span: "wide",
  },
  {
    id: "6",
    src: "/images/gallery/zal-1.jpg",
    alt: "Зона ожидания",
    caption: "Зона ожидания",
    tag: "Зал",
  },
  {
    id: "7",
    src: "/images/gallery/zal-13.jpg",
    alt: "Работа опасным лезвием",
    caption: "Чистый контур",
    tag: "Детали",
  },
  {
    id: "8",
    src: "/images/gallery/zal-14.jpg",
    alt: "Укладка после стрижки",
    caption: "Финишная укладка",
    tag: "Стрижки",
  },
  {
    id: "9",
    src: "/images/gallery/zal-15.jpg",
    alt: "Интерьер барбершопа",
    caption: "Детали интерьера",
    tag: "Зал",
  },
  {
    id: "10",
    src: "/images/gallery/zal-16.jpg",
    alt: "Камуфлирование бороды",
    caption: "Камуфлирование",
    tag: "Стрижки",
  },
];

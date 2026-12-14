export interface ApplicationCarouselSlide {
  id: string;
  kind: "car" | "product";
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  cta: string;
}

export const applicationCarouselSlides: ApplicationCarouselSlide[] = [
  {
    id: "interior",
    kind: "car",
    eyebrow: "汽车内饰",
    title: "座舱里的软开、缓降与回弹",
    description: "顶棚拉手、遮阳板、内门把手、手套箱、中控扶手箱盖与杯托，都是阻尼器/锁扣的典型位置。",
    image: "/images/home/generated/automotive-interior.webp",
    imageAlt:
      "汽车内饰阻尼器应用位置：顶棚拉手、遮阳板、内门把手、手套箱、中控扶手箱盖、杯托",
    href: "/applications/automotive-interior/internal/",
    cta: "查看汽车内饰应用",
  },
  {
    id: "exterior",
    kind: "car",
    eyebrow: "汽车外饰",
    title: "门把手与充电口盖的受控开合",
    description: "前门把手、后门把手、充电口盖与行李箱盖，需要兼顾手感、回弹、耐候与整车外观。",
    image: "/images/home/generated/automotive-side.webp",
    imageAlt:
      "汽车外饰阻尼器与锁扣应用位置：前门把手、后门把手、充电口盖、行李箱盖",
    href: "/applications/automotive-interior/external/",
    cta: "查看汽车外饰应用",
  },
];

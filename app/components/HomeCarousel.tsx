"use client";

import Image from "next/image";
import Link from "next/link";
import Carousel from "./Carousel";

const slides = [
  {
    title: "Divine",
    subtitle: "Elegant floral & citrus",
    image: "/divine-perfume.png",
    cta: "Shop Now",
    href: "/products",
  },
  {
    title: "Rose Garden",
    subtitle: "Timeless rose & musk",
    image: "/rose-garden.png",
    cta: "Discover",
    href: "/products",
  },
  {
    title: "Amber Night",
    subtitle: "Warm woody & oriental",
    image: "/amber-night.png",
    cta: "Explore",
    href: "/products",
  },
  {
    title: "Miss Dior Rose",
    subtitle: "Rose N'Roses — luxurious & feminine",
    image: "/carousel-miss-dior.png",
    cta: "Shop Now",
    href: "/products",
  },
  {
    title: "French Charm",
    subtitle: "Luxury fragrance for women",
    image: "/carousel-charm.png",
    cta: "Discover",
    href: "/products",
  },
  {
    title: "Lady Petal",
    subtitle: "Delicate floral — Pour Femme",
    image: "/carousel-lady-petal.png",
    cta: "Explore",
    href: "/products",
  },
];

export default function HomeCarousel() {
  return (
    <Carousel autoPlay intervalMs={4500} className="max-w-4xl mx-auto">
      {slides.map((slide) => (
        <Link
          key={slide.title}
          href={slide.href}
          className="block relative aspect-[16/9] md:aspect-[21/9] w-full bg-[#FFE4DC] rounded-2xl overflow-hidden border border-[#e8c0c8]"
        >
          <div className="absolute inset-0 flex items-center justify-between gap-6 px-6 md:px-12">
            <div className="relative z-10 max-w-sm">
              <h3 className="font-brand text-2xl md:text-3xl text-[#2d2a26] mb-1">{slide.title}</h3>
              <p className="text-sm text-[#5c564f] mb-4">{slide.subtitle}</p>
              <span className="inline-block px-4 py-2 text-xs font-semibold uppercase tracking-wide bg-[#2d2a26] text-[#FDECEF] rounded-full hover:bg-[#3d3a36] transition-colors">
                {slide.cta}
              </span>
            </div>
            <div className="relative w-32 h-32 md:w-44 md:h-44 flex-shrink-0">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-contain drop-shadow-lg"
                sizes="(max-width: 768px) 128px, 176px"
              />
            </div>
          </div>
        </Link>
      ))}
    </Carousel>
  );
}

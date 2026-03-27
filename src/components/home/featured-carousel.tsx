"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useTranslations } from "next-intl";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";

const CAROUSEL_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2671&auto=format&fit=crop",
    alt: "Students working together",
    label: "carousel.items.collaborate",
  },
  {
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2670&auto=format&fit=crop",
    alt: "Technology in education",
    label: "carousel.items.technology",
  },
  {
    src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2670&auto=format&fit=crop",
    alt: "Global connection",
    label: "carousel.items.global",
  },
  {
    src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2670&auto=format&fit=crop",
    alt: "Innovation and learning",
    label: "carousel.items.innovation",
  },
] as const;

export function FeaturedCarousel() {
  const translate = useTranslations("HomePage");
  
  const plugin = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  );

  return (
    <div className="w-full max-w-5xl mx-auto py-12">
      <div className="mb-8 text-center md:text-left">
        <h3 className="text-2xl md:text-3xl font-semibold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
          {translate("carousel.title")}
        </h3>
        <p className="mt-2 text-muted-foreground text-sm md:text-base">
          {translate("carousel.subtitle")}
        </p>
      </div>

      <Carousel
        plugins={[plugin.current]}
        className="w-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
        opts={{
          align: "start",
          loop: true,
        }}
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {CAROUSEL_IMAGES.map((image, index) => (
            <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <div className="relative overflow-hidden rounded-2xl border bg-background aspect-4/3 group shadow-sm transition-all hover:shadow-md">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <span className="text-white font-medium text-lg drop-shadow-md">
                      {translate(image.label)}
                    </span>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex -left-12 border-muted" />
        <CarouselNext className="hidden md:flex -right-12 border-muted" />
      </Carousel>
    </div>
  );
}

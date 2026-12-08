"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

// 4 banner slides – same titles, images and order as the reference site
// (https://skillkwizz-website.vercel.app/)
const slides = [
  {
    title: "Skill Assessment",
    image: "/images/homepage/Carousel/Drivers License.jpg",
    align: "left",
  },
  {
    title: "Quiz Excellence",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    align: "left",
  },
  {
    title: "Learning Journey",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    align: "left",
  },
  {
    title: "Hiring Simplified",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    align: "center",
  },
] as const;

const AUTOPLAY_MS = 5000;

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback(
    (index: number) => setCurrent((index + slides.length) % slides.length),
    []
  );
  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="SkillKwiz highlights"
      className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden bg-[#00418d]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((slide, index) => {
        const isActive = index === current;
        const position =
          index === current
            ? "opacity-100 translate-x-0"
            : index < current
            ? "opacity-0 -translate-x-full"
            : "opacity-0 translate-x-full";

        return (
          <div
            key={slide.title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
            aria-hidden={!isActive}
            className={`absolute inset-0 w-full h-full transition-all duration-700 ease-in-out ${position}`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover"
            />
            {/* light overlay so the heading is always readable */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/70 via-white/20 to-transparent" />

            <h2
              className={`absolute top-1/3 text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-600 to-yellow-400 bg-clip-text text-transparent drop-shadow-sm ${
                slide.align === "center"
                  ? "left-1/2 -translate-x-1/2 text-center"
                  : "left-6 md:left-16 max-w-[12ch]"
              }`}
            >
              {slide.title}
            </h2>
          </div>
        );
      })}

      {/* Prev / Next */}
      <button
        type="button"
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 rounded-full bg-white/80 p-2 text-[#00418d] shadow hover:bg-white transition"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 rounded-full bg-white/80 p-2 text-[#00418d] shadow hover:bg-white transition"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === current}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              index === current ? "w-8 bg-[#f73e5d]" : "w-2.5 bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

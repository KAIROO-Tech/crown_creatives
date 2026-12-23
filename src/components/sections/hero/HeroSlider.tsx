"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

const SLIDE_DURATION = 5000;

// Slides scroll natively, so swiping works even before JavaScript loads.
export function HeroSlider({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const slides = Children.toArray(children);

  function goTo(index: number, behavior: ScrollBehavior = "smooth") {
    const track = trackRef.current;
    track?.scrollTo({ left: index * track.clientWidth, behavior });
  }

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setTimeout(() => {
      const isLast = active === slides.length - 1;
      goTo(isLast ? 0 : active + 1, isLast ? "instant" : "smooth");
    }, SLIDE_DURATION);
    return () => clearTimeout(timer);
  }, [active, paused, slides.length]);

  return (
    <section
      aria-label="Highlights"
      className="relative"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        ref={trackRef}
        onScroll={(event) => {
          const { scrollLeft, clientWidth } = event.currentTarget;
          setActive(Math.round(scrollLeft / clientWidth));
        }}
        className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto"
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            inert={index !== active}
            className="min-h-[540px] w-full shrink-0 snap-start"
          >
            {slide}
          </div>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-6 flex justify-center">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === active}
            onClick={() => goTo(index)}
            className="group p-2"
          >
            <span className="block size-3 rounded-full bg-white transition-colors group-aria-[current=true]:bg-accent" />
          </button>
        ))}
      </div>
    </section>
  );
}

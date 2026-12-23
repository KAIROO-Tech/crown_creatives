"use client";

import { useRef, type ReactNode } from "react";
import { AngleLeftIcon, AngleRightIcon } from "@/components/ui/icons";

type TestimonialSliderProps = { heading: ReactNode; children: ReactNode };

export function TestimonialSlider({ heading, children }: TestimonialSliderProps) {
  const trackRef = useRef<HTMLUListElement>(null);

  // Move by one card, wrapping around at either end.
  function move(direction: 1 | -1) {
    const track = trackRef.current;
    const card = track?.firstElementChild;
    if (!track || !card) return;

    const end = track.scrollWidth - track.clientWidth;
    const atStart = track.scrollLeft <= 1;
    const atEnd = track.scrollLeft >= end - 1;

    if (direction === 1 && atEnd) track.scrollTo({ left: 0 });
    else if (direction === -1 && atStart) track.scrollTo({ left: end });
    else track.scrollBy({ left: direction * card.clientWidth });
  }

  const buttonClass =
    "flex size-11 cursor-pointer items-center justify-center rounded border-2 border-line text-xl hover:border-brand hover:bg-brand hover:text-white";

  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-4">
        {heading}
        <div className="flex shrink-0 gap-2.5">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => move(-1)}
            className={buttonClass}
          >
            <AngleLeftIcon />
          </button>
          <button type="button" aria-label="Next" onClick={() => move(1)} className={buttonClass}>
            <AngleRightIcon />
          </button>
        </div>
      </div>
      <ul
        ref={trackRef}
        className="flex snap-x snap-mandatory [scrollbar-width:none] gap-7 overflow-x-auto motion-safe:scroll-smooth"
      >
        {children}
      </ul>
    </>
  );
}

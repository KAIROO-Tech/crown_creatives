import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { heroSlides } from "@/content/hero";
import { HeroSlider } from "./HeroSlider";

export function Hero() {
  return (
    <HeroSlider>
      {heroSlides.map((slide, index) => (
        <div key={slide.title} className="relative flex h-full items-center justify-center">
          <Image
            src={slide.image}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            {...(index === 0
              ? { preload: true, fetchPriority: "high" as const }
              : { loading: "lazy" as const })}
          />
          <div className="absolute inset-0 bg-brand/75" />
          <div className="relative max-w-3xl px-5 pt-12 pb-20 text-center text-white">
            <p className="mb-2 text-lg text-accent uppercase sm:text-2xl">{slide.subtitle}</p>
            <h2 className="text-4xl leading-tight font-semibold sm:text-[60px] sm:leading-[70px]">
              {slide.title}
            </h2>
            {slide.text && (
              <p className="mt-5 whitespace-pre-line sm:text-lg">{slide.text}</p>
            )}
            <div className="mt-8 flex flex-wrap justify-center gap-4 sm:gap-7">
              <ButtonLink href="/#about" variant="light">
                LEARN MORE
              </ButtonLink>
              <ButtonLink href="/#contact">CONTACT US</ButtonLink>
            </div>
          </div>
        </div>
      ))}
    </HeroSlider>
  );
}

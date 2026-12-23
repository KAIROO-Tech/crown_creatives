import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/hero/Hero";
import { LatestProducts } from "@/components/sections/LatestProducts";
import { Partners } from "@/components/sections/Partners";
import { ProvidedProducts } from "@/components/sections/ProvidedProducts";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/testimonials/Testimonials";
import { Values } from "@/components/sections/Values";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Values />
      <ProvidedProducts />
      <LatestProducts />
      <Gallery />
      <Stats />
      <Testimonials />
      <Partners />
      <Contact />
    </>
  );
}

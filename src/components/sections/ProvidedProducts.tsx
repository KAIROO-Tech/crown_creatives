import Image from "next/image";
import background from "@/assets/images/backgrounds/stickers.jpg";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { providedProducts } from "@/content/products";

export function ProvidedProducts() {
  return (
    <section className="relative py-16 lg:py-24">
      <Image src={background} alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-y-0 left-0 w-full bg-brand/90 lg:w-[55%]" />
      <Container className="relative">
        <SectionHeading subtitle="We" title="Provide Products" light />
        <div className="mt-5 flex flex-wrap gap-x-14 text-white">
          {providedProducts.map((column) => (
            <ul key={column[0]}>
              {column.map((name) => (
                <li key={name} className="mb-3.5 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="size-3 shrink-0 rounded-full border border-accent"
                  />
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </Container>
    </section>
  );
}

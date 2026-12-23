import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { latestProducts, type Product } from "@/content/products";

function ProductCard({ id, title, text, image, thumb }: Product) {
  return (
    <li id={id} className="rounded bg-white text-center shadow-[0_0_30px_rgb(0_0_0/0.12)]">
      <Image
        src={image}
        alt={title}
        sizes="(min-width: 1172px) 360px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="h-[250px] w-full rounded-t object-cover"
      />
      <div className="px-6 pb-10">
        <div className="relative mx-auto -mt-10 mb-5 flex size-20 items-center justify-center rounded-full bg-white shadow-[0_0_30px_rgb(0_0_0/0.12)]">
          <Image src={thumb} alt="" sizes="40px" className="size-10 object-cover" />
        </div>
        <h3 className="text-2xl font-bold text-ink">{title}</h3>
        {text && <p className="mt-3">{text}</p>}
      </div>
    </li>
  );
}

export function LatestProducts() {
  return (
    <section id="products" className="py-16 lg:py-24">
      <Container>
        <SectionHeading subtitle="OUR" title="Latest Product" align="center" />
        <ul className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {latestProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </ul>
      </Container>
    </section>
  );
}

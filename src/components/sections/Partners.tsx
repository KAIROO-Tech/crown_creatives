import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { partners } from "@/content/partners";

export function Partners() {
  return (
    <section aria-label="Partners" className="py-14 lg:py-20">
      <Container>
        <ul className="grid grid-cols-2 items-center gap-8 md:grid-cols-4">
          {partners.map(({ name, image }) => (
            <li key={name}>
              <Image
                src={image}
                alt={name}
                sizes="175px"
                className="mx-auto h-auto max-h-[110px] w-auto max-w-[80%] grayscale transition hover:grayscale-0"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

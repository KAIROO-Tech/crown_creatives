import Image from "next/image";
import aboutImage from "@/assets/images/about/about.jpg";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="py-16 lg:py-24">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading as="h1" subtitle="WELCOME TO" title="Crown Creative Arts" />
          <p className="mt-5">
            Established in the year of <strong>2014</strong>, <strong>Crown Creative Arts</strong>{" "}
            are the leading <strong>Manufacturer, Wholesaler , Supplier</strong> of an extensive
            array of{" "}
            <strong>
              Pvc Stickers, Dome Stickers , Vinyl Sticker , Metal Sticker , Paper Sticker , Panel
              Stickers{" "}
            </strong>
            etc. We direct all our activities to cater the expectations of customers by providing
            them excellent quality products as per their gratification. Moreover, we follow moral
            business policies and crystal pure transparency in all our transactions to keep healthy
            relations with the customers.
          </p>
          <p className="mt-5 mb-7">
            For our accomplishment story, we are grateful to our <strong>Mr. Bishan Singh</strong>,
            whose continual backing and direction have been useful to us for attaining exponential
            development in the current market.
          </p>
          <ButtonLink href="/#values">READ MORE</ButtonLink>
        </div>
        <Image
          src={aboutImage}
          alt="Sheets of dome stickers made by Crown Creative Arts"
          sizes="(min-width: 1172px) 550px, (min-width: 1024px) 50vw, 100vw"
          className="w-full rounded"
        />
      </Container>
    </section>
  );
}

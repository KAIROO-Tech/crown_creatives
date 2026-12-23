import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { QuoteIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/content/testimonials";
import { TestimonialSlider } from "./TestimonialSlider";

export function Testimonials() {
  return (
    <section className="pt-16 lg:pt-24">
      <Container>
        <TestimonialSlider
          heading={<SectionHeading subtitle="OUR CLIENTS" title="Happy with Customers" />}
        >
          {testimonials.map(({ name, role, text, image }) => (
            <li
              key={name}
              className="w-full shrink-0 snap-start bg-[#f7f7f7] px-8 pt-12 pb-10 sm:w-[calc((100%-28px)/2)] lg:w-[calc((100%-56px)/3)]"
            >
              <QuoteIcon className="text-[42px] text-accent" />
              <p className="mt-5">{text}</p>
              <div className="mt-9 flex items-center gap-4">
                <Image src={image} alt="" sizes="50px" className="size-[50px] rounded-full" />
                <div>
                  <h3 className="text-xl font-semibold text-brand">{name}</h3>
                  <p className="leading-tight">{role}</p>
                </div>
              </div>
            </li>
          ))}
        </TestimonialSlider>
      </Container>
    </section>
  );
}

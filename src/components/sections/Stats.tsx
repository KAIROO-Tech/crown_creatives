import Image from "next/image";
import background from "@/assets/images/backgrounds/stats.jpg";
import { Container } from "@/components/ui/Container";
import { stats } from "@/content/stats";

export function Stats() {
  return (
    <section className="relative py-14 text-center text-white lg:py-24">
      <Image src={background} alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-brand/70" />
      <Container className="relative">
        <dl className="grid divide-line max-sm:gap-8 sm:grid-cols-3 sm:divide-x">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-[22px]">{label}</dt>
              <dd className="text-6xl font-semibold lg:text-[80px] lg:leading-[1.2]">{value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

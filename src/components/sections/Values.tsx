import { Container } from "@/components/ui/Container";
import { values } from "@/content/values";

export function Values() {
  return (
    <section id="values" className="pb-16 lg:pb-24">
      <Container>
        <ul className="grid divide-line bg-white px-6 py-4 text-center shadow-[0_0_40px_rgb(0_0_0/0.1)] max-sm:divide-y sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:px-0 lg:py-14">
          {values.map(({ title, text, Icon }) => (
            <li key={title} className="px-4 py-8 lg:px-7 lg:py-0">
              <Icon className="mx-auto text-[52px] text-brand" />
              <h2 className="mt-5 mb-2.5 text-2xl font-bold text-black">{title}</h2>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

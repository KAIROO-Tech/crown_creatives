import { Container } from "@/components/ui/Container";
import { PhoneIcon } from "@/components/ui/icons";
import { site } from "@/content/site";

// Split background: the box overlaps the white page and the green footer below it.
export function Contact() {
  return (
    <section id="contact" className="bg-linear-to-b from-white from-50% to-brand to-50%">
      <Container>
        <div className="grid items-center gap-8 rounded bg-accent p-6 text-white sm:p-10 lg:grid-cols-[5fr_7fr]">
          <div className="flex items-center gap-4">
            <span className="flex size-[60px] shrink-0 items-center justify-center rounded-full border border-dashed border-white text-2xl">
              <PhoneIcon />
            </span>
            <div>
              <h2 className="text-lg font-semibold">CALL US ON</h2>
              <p className="text-2xl font-bold sm:text-4xl sm:leading-[1.4]">
                <a href={site.phones[0].href} className="whitespace-nowrap">
                  {site.phones[0].label}
                </a>
                ,{" "}
                <a href={site.phones[1].href}>{site.phones[1].label}</a>
              </p>
            </div>
          </div>

          {/* TODO: point this at a real endpoint. For now it opens the visitor's mail app. */}
          <form
            action={`mailto:${site.email}`}
            method="get"
            className="flex flex-col gap-4 sm:flex-row"
          >
            <input type="hidden" name="subject" value="Subscribe" />
            <input
              type="email"
              name="body"
              required
              autoComplete="email"
              aria-label="E-mail Address"
              placeholder="E-mail Address"
              className="h-[50px] w-full rounded bg-white px-5 text-ink"
            />
            <button
              type="submit"
              className="h-[50px] shrink-0 cursor-pointer rounded bg-brand px-6 text-lg font-semibold transition-colors hover:bg-white hover:text-brand"
            >
              SUBSCRIBE
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}

import Image from "next/image";
import pattern from "@/assets/images/backgrounds/pattern.png";
import { Container } from "@/components/ui/Container";
import { CloseIcon, PlusIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { galleryItems } from "@/content/gallery";

// The enlarged view uses the browser's built-in popover, so it needs no JavaScript.
export function Gallery() {
  return (
    <section
      id="gallery"
      className="py-16 lg:py-24"
      style={{ backgroundImage: `url(${pattern.src})` }}
    >
      <Container>
        <SectionHeading subtitle="OUR WORKS" title="Product Gallery" />
      </Container>
      <ul className="mt-6 grid gap-4 px-4 sm:grid-cols-2 sm:gap-7 sm:px-7 xl:grid-cols-4">
        {galleryItems.map(({ id, title, image }) => (
          <li key={id}>
            <button
              type="button"
              popoverTarget={`gallery-${id}`}
              className="group relative block w-full cursor-pointer overflow-hidden rounded"
            >
              <Image
                src={image}
                alt=""
                sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="h-[250px] w-full object-cover"
              />
              <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/80 text-xl font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="flex size-10 items-center justify-center rounded-full bg-lime text-base">
                  <PlusIcon />
                </span>
                {title}
              </span>
            </button>

            <div
              id={`gallery-${id}`}
              popover="auto"
              className="m-auto max-w-[92vw] rounded bg-white p-3 backdrop:bg-black/80"
            >
              <Image
                src={image}
                alt={title}
                sizes="92vw"
                className="max-h-[80dvh] w-auto object-contain"
              />
              <div className="mt-2 flex items-center justify-between gap-4">
                <p>{title}</p>
                <button
                  type="button"
                  popoverTarget={`gallery-${id}`}
                  popoverTargetAction="hide"
                  aria-label="Close"
                  className="flex size-10 cursor-pointer items-center justify-center text-xl"
                >
                  <CloseIcon />
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

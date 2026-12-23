import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { productLinks } from "@/content/navigation";
import { site } from "@/content/site";
import { socialLinks } from "@/content/social";

function FooterHeading({ children }: { children: ReactNode }) {
  return <h2 className="mb-5 text-2xl font-semibold">{children}</h2>;
}

export function Footer() {
  return (
    <footer className="bg-brand text-white">
      <Container className="grid gap-10 pt-16 pb-16 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
        <div className="md:col-span-2 lg:col-span-1 lg:pr-16">
          <FooterHeading>About Company</FooterHeading>
          <p>{site.footerAbout}</p>
          <ul className="mt-8 flex gap-4">
            {socialLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full border border-white transition-colors hover:bg-white hover:text-brand"
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <FooterHeading>Our Product</FooterHeading>
          <ul className="space-y-2.5">
            {productLinks.slice(0, 6).map((link) => (
              <li key={link.label} className="flex items-center gap-3.5">
                <span aria-hidden="true" className="size-4 rounded-full border border-white" />
                <Link href={link.href} className="hover:text-lime">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <FooterHeading>Contact Information</FooterHeading>
          <ul className="space-y-2.5">
            <li>
              <span className="text-accent">Phone: </span>
              <a href={site.phones[0].href}>{site.phones[0].label}</a>,{" "}
              <a href={site.phones[1].href}>{site.phones[1].label}</a>
            </li>
            <li>
              <span className="text-accent">Email: </span>
              <a href={`mailto:${site.email}`} className="break-words">
                {site.email}
              </a>
            </li>
            <li>
              <span className="text-accent">Address: </span>
              {site.address}
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/50 py-4 text-center">
        <Container>
          <p>
            Crown Creative Arts Copyright © 2026. All Rights Reserved. Designed &amp; Developed
            by{" "}
            <a href="https://weboddish.in/" target="_blank" className="underline">
              Web Oddish Solutions
            </a>
          </p>
        </Container>
      </div>
    </footer>
  );
}

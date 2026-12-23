import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/images/logo.png";
import { Container } from "@/components/ui/Container";
import { EnvelopeIcon, PhoneIcon } from "@/components/ui/icons";
import { site } from "@/content/site";
import { socialLinks } from "@/content/social";
import { DesktopNav } from "./DesktopNav";
import { MobileMenu } from "./MobileMenu";

function Logo() {
  return (
    <Link href="/" className="shrink-0">
      <Image src={logo} alt={site.name} loading="eager" />
    </Link>
  );
}

// `contents` lets the navigation bar stick to the page instead of to <header>.
export function Header() {
  return (
    <header className="contents">
      <div className="hidden bg-brand text-[15px] text-white lg:block">
        <Container className="flex items-center justify-between py-0.5">
          <p>Opening Hours: {site.openingHours}</p>
          <ul className="flex gap-2">
            {socialLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} aria-label={label} className="block p-2 hover:text-lime">
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </div>

      <div className="hidden border-b border-line bg-white lg:block">
        <Container className="flex items-center justify-between py-2.5">
          <Logo />
          <ul className="flex gap-16 text-lg leading-7 font-semibold">
            <li className="flex items-center gap-3">
              <PhoneIcon className="text-[34px] text-accent" />
              <div>
                <p className="text-accent">Call Us</p>
                <p className="text-ink">
                  <a href={site.phones[0].href}>{site.phones[0].label}</a>,{" "}
                  <a href={site.phones[1].href}>{site.phones[1].label}</a>
                </p>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <EnvelopeIcon className="text-[34px] text-accent" />
              <div>
                <p className="text-accent">E-mail</p>
                <a href={`mailto:${site.email}`} className="text-ink">
                  {site.email}
                </a>
              </div>
            </li>
          </ul>
        </Container>
      </div>

      <div className="sticky top-0 z-40 bg-white shadow-sm">
        <Container className="hidden items-stretch justify-between lg:flex">
          <DesktopNav />
          <Link
            href="/#contact"
            className="flex items-center bg-accent px-8 text-lg text-white transition-colors hover:bg-brand"
          >
            GET A QUOTE
          </Link>
        </Container>
        <Container className="flex items-center justify-between py-2 lg:hidden">
          <Logo />
          <MobileMenu />
        </Container>
      </div>
    </header>
  );
}

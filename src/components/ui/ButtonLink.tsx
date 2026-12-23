import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  accent: "border-accent bg-accent text-white hover:bg-transparent hover:text-accent",
  light: "border-white bg-white text-black hover:bg-transparent hover:text-white",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
};

export function ButtonLink({ href, children, variant = "accent" }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded border px-6 py-2.5 text-base whitespace-nowrap transition-colors sm:px-8 sm:text-lg ${variants[variant]}`}
    >
      {children}
    </Link>
  );
}

import { site } from "./site";

export type NavItem = {
  label: string;
  href: string;
  newTab?: boolean;
  children?: { label: string; href: string }[];
};

// Categories with a card in the "Latest Product" section link straight to it.
export const productLinks = [
  { label: "Domes stickers", href: "/#dome-sticker" },
  { label: "PU Stickers", href: "/#products" },
  { label: "Resin Metal Stickers", href: "/#resin-metal-stickers" },
  { label: "Panel Sticker", href: "/#products" },
  { label: "Paper Sticker", href: "/#products" },
  { label: "Vinyal Sticker", href: "/#products" },
  { label: "PVC Sticker", href: "/#products" },
  { label: "Dome Sticker", href: "/#dome-sticker" },
  { label: "Epoxy Sticker", href: "/#epoxy-sticker" },
  { label: "Metal Stickers", href: "/#metal-stickers" },
];

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Products", href: "/#products", children: productLinks },
  { label: "Download Brochure", href: site.brochure, newTab: true },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact Us", href: "/#contact" },
];

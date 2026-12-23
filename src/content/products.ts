import type { StaticImageData } from "next/image";
import domeBubbleThumb from "@/assets/images/products/dome-bubble-thumb.png";
import domeBubble from "@/assets/images/products/dome-bubble.webp";
import domeCounter from "@/assets/images/products/dome-counter.webp";
import domeThumb from "@/assets/images/products/dome-thumb.jpg";
import dome from "@/assets/images/products/dome.jpg";
import epoxyThumb from "@/assets/images/products/epoxy-thumb.jpg";
import epoxy from "@/assets/images/products/epoxy.jpg";
import metalThumb from "@/assets/images/products/metal-thumb.jpg";
import metal from "@/assets/images/products/metal.jpg";
import resinMetal from "@/assets/images/products/resin-metal.jpg";

// "We Provide Products" list, one array per column.
export const providedProducts = [
  ["Metal Stickers", "Epoxy Sticker", "Dome Sticker", "PVC Sticker"],
  ["Domes stickers", "PU Stickers", "Resin Metal Stickers", "Panel Sticker"],
];

export type Product = {
  /** Anchor used by the Products menu. Must be unique on the page. */
  id: string;
  title: string;
  text?: string;
  image: StaticImageData;
  thumb: StaticImageData;
};

const metalText =
  "We are one of the India biggest manufacturer of Electroplated Metal Stickers based in Bawana (India). We make 24kt Gold, Rose Gold, Copper, Silver, Chrome & Black stickers for Visiting Cards, Wedding Cards, Gift Boxes, Jewellery Boxes, Trophies, Diaries, Watches, Portraits, Electronic Products and many more..";

export const latestProducts: Product[] = [
  {
    id: "epoxy-sticker",
    title: "Epoxy Sticker",
    text: "it can use all kinds of plain surfaces , and easy to paste ,",
    image: epoxy,
    thumb: epoxyThumb,
  },
  {
    id: "dome-sticker",
    title: "Dome Sticker",
    text: "Stickers",
    image: dome,
    thumb: domeThumb,
  },
  {
    id: "dome-sticker-counter",
    title: "Dome Sticker",
    // No main image was set on the old site, so the thumbnail is used for both.
    image: domeCounter,
    thumb: domeCounter,
  },
  {
    id: "dome-sticker-bubble",
    title: "Dome Sticker",
    image: domeBubble,
    thumb: domeBubbleThumb,
  },
  {
    id: "resin-metal-stickers",
    title: "Resin Metal Stickers",
    text: metalText,
    image: resinMetal,
    thumb: resinMetal,
  },
  {
    id: "metal-stickers",
    title: "Metal Stickers",
    text: metalText,
    image: metal,
    thumb: metalThumb,
  },
];

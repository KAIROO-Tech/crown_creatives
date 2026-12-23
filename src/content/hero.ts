import brands from "@/assets/images/hero/brands.jpg";
import dome from "@/assets/images/hero/dome.jpg";
import guarantee from "@/assets/images/hero/guarantee.jpg";
import quality from "@/assets/images/hero/quality.jpg";
import vinyl from "@/assets/images/hero/vinyl.jpg";
import metal from "@/assets/images/products/metal.jpg";

export const heroSlides = [
  {
    subtitle: "A HHV Gurantee",
    title: "1",
    text: `(1) 100% Quality Products
(2) Fastest Deliveries
(3) Regular Supplies on Schedule
(4) Prompt Communication
(5) Free Sample Across India`,
    image: guarantee,
  },
  {
    subtitle: "security for the",
    title: "BEST BRANDS",
    image: brands,
  },
  {
    subtitle: "Having a 100% Satisified Clientbase for-",
    title: "QUALITY, TECHNOLOGY & SERVICES",
    image: quality,
  },
  {
    subtitle: "We are the Manufacturer and Supplier of wide range of stickers",
    title: "Vinyl Stickers",
    text: "Manufacturer of a wide range of products which include Vinyl Adhesive Sticker, Vinyl Cut Letter Stickers, Epoxy Sticker, Polycarbonate Label Stickers, Polycarbonate (PC) Labels and Die Cut Sticker.",
    image: vinyl,
  },
  {
    subtitle: "India's Leading manufacturer of Dome Stickers",
    title: "Dome Stickers",
    text: "These are PU coated and available with a printed design base and covered with a thick coating of polyurethane. A huge benefit of these labels is that they are eye-catching with a dome type look and they deliver a three-dimensional impression.",
    image: dome,
  },
  {
    subtitle: "India's Leading manufacturer of Stickers",
    title: "Metal Stickers",
    text: "We are one of the India biggest manufacturer of Electroplated Metal Stickers based in Bawana (India). We make 24kt Gold, Rose Gold, Copper, Silver, Chrome & Black stickers for Visiting Cards, Wedding Cards, Gift Boxes, Jewellery Boxes, Trophies, Diaries, Watches, Portraits, Electronic Products and many more..",
    // The original slide image is missing on the old server, so this reuses the
    // Metal Stickers product photo.
    image: metal,
  },
];

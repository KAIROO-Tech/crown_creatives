import logo from "@/assets/images/logo.png";
import { site } from "./site";

// schema.org data that search engines read. Rendered in app/layout.tsx.
export const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: `${site.url}/`,
    logo: `${site.url}${logo.src}`,
  },
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    image: `${site.url}${logo.src}`,
    url: `${site.url}/`,
    telephone: "9773971567",
    address: {
      "@type": "PostalAddress",
      streetAddress: "G-26 Sector 2, Bawana Industrial Area",
      addressLocality: "Delhi",
      postalCode: "110039",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 28.793229,
      longitude: 77.0483355,
    },
  },
];

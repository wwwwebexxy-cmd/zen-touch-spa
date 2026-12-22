import { NavLink } from "@/types";

export const site = {
  name: "ZEN TOUCH SPA",
  legalName: "Zen Touch Spa",
  shortName: "Zen Touch Spa",
  tagline: "Relax · Refresh · Rejuvenate",
  description:
    "Zen Touch Spa in Ajman offers Thai, Arabic, deep tissue, Moroccan bath, lotion and relaxation treatments in a calm setting for men's wellness.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://zen-touch-spa.com",
  address: "Ajman, United Arab Emirates",
  phone: "+971 50 683 9711",
  phoneLink: "+971506839711",
  email: "Zentouch5@gmail.com",
  mapsLink: "https://www.google.com/maps/place/25%C2%B023'19.8%22N+55%C2%B031'22.5%22E/@25.3888264,55.5203362,17z/data=!3m1!4b1!4m4!3m3!8m2!3d25.3888264!4d55.5229111?hl=en&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  mapsEmbed: "https://maps.google.com/maps?q=25.3888264,55.5229111&z=16&output=embed",
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/#contact" },
];

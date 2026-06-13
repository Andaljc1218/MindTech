export const siteConfig = {
  name: "MindTech",
  tagline: "Developing Future Technology Professionals",
  description:
    "Providing industry-relevant training, certification, and OJT opportunities for aspiring IT professionals.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://mindtech.com.ph",
  email: "info@mindtech.com.ph",
  phone: "+63 (2) 8123 4567",
  address: "123 Technology Avenue, Quezon City, Metro Manila, Philippines",
  social: {
    facebook: "https://facebook.com/mindtech",
    linkedin: "https://linkedin.com/company/mindtech",
    instagram: "https://instagram.com/mindtech",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Programs", href: "/programs" },
    { label: "Accomplishments", href: "/accomplishments" },
    { label: "Team", href: "/team" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type NavItem = (typeof siteConfig.nav)[number];

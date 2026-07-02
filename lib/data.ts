export type NavLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
  tags: string[];
  description: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
};

// ─── Brand constants ───────────────────────────────────────────────────────────
export const BRAND = {
  name: "Maren Holst",
  tagline: "Designer crafting bold digital experiences",
  email: "hello@marenholst.com",
  location: "Berlin, Germany",
  accent: "#FF4D00",
  twitter: "https://twitter.com/marenholst",
  instagram: "https://instagram.com/marenholst",
  dribbble: "https://dribbble.com/marenholst",
  linkedin: "https://linkedin.com/in/marenholst",
} as const;

// ─── Navigation (single source of truth) ──────────────────────────────────────
export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const navCTA = {
  label: "Let's Talk",
  href: "#contact",
};
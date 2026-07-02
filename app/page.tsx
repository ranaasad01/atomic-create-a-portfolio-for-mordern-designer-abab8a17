"use client";

import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowRight, Star, Check, Mail, MapPin, MessageCircle as Twitter, Briefcase as Linkedin, Camera as Instagram, ArrowUpRight, Sparkles } from 'lucide-react';
import { BRAND } from "@/lib/data";
import { fadeInUp, fadeIn, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";

// ─── Inline data ───────────────────────────────────────────────────────────────

const projects = [
  {
    id: "p1",
    title: "Flux Brand Identity",
    category: "Branding",
    year: "2024",
    image: "https://fluxbranding.com/wp-content/uploads/2022/05/identity_icon.jpg",
    tags: ["Logo", "Visual System", "Motion"],
    description: "A complete visual identity for a Berlin-based fintech startup, spanning logo, color system, and motion guidelines.",
    size: "large",
  },
  {
    id: "p2",
    title: "Orbit App UI",
    category: "Product Design",
    year: "2024",
    image: "https://images.panascais.net/projects/orbit/orbit-thumbnail-portrait-ad2eb713593ee649-1920.jpg",
    tags: ["UX", "UI", "Prototyping"],
    description: "End-to-end product design for a productivity app used by 40k+ users across Europe.",
    size: "small",
  },
  {
    id: "p3",
    title: "Noma Editorial",
    category: "Art Direction",
    year: "2023",
    image: "https://static01.nyt.com/images/2023/01/11/multimedia/11noma-notebook1-1-7597/09noma-notebook1-1-7597-articleLarge.jpg?quality=75&auto=webp&disable=upscale",
    tags: ["Typography", "Layout", "Print"],
    description: "Art direction for a quarterly design magazine, blending Swiss grid principles with contemporary editorial flair.",
    size: "small",
  },
  {
    id: "p4",
    title: "Solaris Campaign",
    category: "Digital Campaign",
    year: "2023",
    image: "https://preview.redd.it/so-i-finished-the-solaris-campaign-v0-zajznrlhdjxg1.jpeg?width=1919&format=pjpg&auto=webp&s=b3c96deccc1ae0ad9ac339546b7d61a676aa9141",
    tags: ["Campaign", "Social", "Animation"],
    description: "A multi-platform digital campaign for a sustainable fashion label, reaching 2M+ impressions in its first week.",
    size: "large",
  },
];

const services = [
  {
    id: "s1",
    number: "01",
    title: "Brand Identity",
    description: "From naming and strategy to logo systems and brand guidelines, I build identities that hold up across every touchpoint.",
    deliverables: ["Logo & mark", "Color & type system", "Brand guidelines", "Motion principles"],
  },
  {
    id: "s2",
    number: "02",
    title: "Product Design",
    description: "Research-led UX paired with pixel-precise UI. I design digital products that feel intuitive and look exceptional.",
    deliverables: ["User research", "Wireframes & flows", "High-fidelity UI", "Interactive prototypes"],
  },
  {
    id: "s3",
    number: "03",
    title: "Art Direction",
    description: "Creative direction for campaigns, editorials, and launches. I shape the visual language that makes a moment memorable.",
    deliverables: ["Concept development", "Visual storytelling", "Campaign systems", "Photography direction"],
  },
  {
    id: "s4",
    number: "04",
    title: "Design Systems",
    description: "Scalable component libraries and design tokens that keep product teams moving fast without sacrificing quality.",
    deliverables: ["Component library", "Design tokens", "Documentation", "Figma handoff"],
  },
];

const testimonials = [
  {
    id: "t1",
    name: "Jonas Weber",
    role: "CEO",
    company: "Flux Technologies",
    quote: "Maren transformed how we present ourselves to the world. The identity she built gave us the confidence to pitch Series A investors and win.",
    avatar: "https://media.licdn.com/dms/image/v2/D4E03AQGqJZgYUosbOg/profile-displayphoto-shrink_200_200/B4EZZzGbUlH0Ac-/0/1745687788438?e=2147483647&v=beta&t=2YA4FdPeYez0rpdBHd-AjyrU-EKMtFEClKl8G04DGDM",
  },
  {
    id: "t2",
    name: "Lena Brandt",
    role: "Head of Product",
    company: "Orbit Labs",
    quote: "Working with Maren felt like having a co-founder who happened to be a world-class designer. She understood our users better than we did.",
    avatar: "https://static.wikia.nocookie.net/ww2-movie-characters/images/f/f9/Lena_Brandt.png/revision/latest?cb=20240827150140",
  },
  {
    id: "t3",
    name: "Sven Richter",
    role: "Creative Director",
    company: "Noma Magazine",
    quote: "The editorial system she designed for us has become our signature. Every issue feels cohesive yet surprising. Exactly what we needed.",
    avatar: "https://media.licdn.com/dms/image/v2/C4D03AQEwhBD29JfdHw/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1516513310339?e=2147483647&v=beta&t=G6h8jIt79QAihcuhCoffr2tmFxwqNHg6xgO5y7GguQs",
  },
];

const stats = [
  { value: "8+", label: "Years of practice" },
  { value: "60+", label: "Projects delivered" },
  { value: "3", label: "Continents served" },
  { value: "12", label: "Awards received" },
];

// ─── Hover card variant ────────────────────────────────────────────────────────
const cardHover: Variants = {
  rest: { scale: 1, y: 0 },
  hover: { scale: 1.02, y: -4, transition: { duration: 0.3, ease: "easeOut" } },
};

const imageHover: Variants = {
  rest: { scale: 1 },
  hover: { scale: 1.06, transition: { duration: 0.5, ease: "easeOut" } },
};

// ─── Component ────────────────────────────────────────────────────────────────
export default function HomePage() {
  const t = useTranslations();

  return (
    <main className="bg-[#0A0A0A] text-[#F5F5F5] overflow-x-hidden">

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section id="home" className="relative min-h-screen flex flex-col justify-end pb-20 md:pb-28 pt-32">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#FF4D00]/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-10 w-full">
          {/* Eyebrow */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="flex items-center gap-2 mb-8"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#FF4D00]/30 bg-[#FF4D00]/10 text-[#FF4D00] text-xs font-semibold uppercase tracking-widest">
              <Sparkles size={11} />
              {t("hero.available")}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="font-space font-bold text-[clamp(3rem,9vw,8rem)] leading-[0.92] tracking-tight text-balance"
          >
            <motion.span variants={fadeInUp} className="block">
              {t("hero.line1")}
            </motion.span>
            <motion.span variants={fadeInUp} className="block text-[#FF4D00]">
              {t("hero.line2")}
            </motion.span>
            <motion.span variants={fadeInUp} className="block">
              {t("hero.line3")}
            </motion.span>
          </motion.h1>

          {/* Sub row */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="mt-10 flex flex-col md:flex-row md:items-end gap-8 md:gap-16"
          >
            <p className="max-w-sm text-[#F5F5F5]/55 text-lg leading-relaxed">
              {t("hero.sub")}
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group inline-flex items-center gap-2 px-6 py-3 bg-[#FF4D00] text-white font-semibold rounded-full hover:bg-[#FF4D00]/90 transition-all duration-300 hover:scale-105"
              >
                {t("hero.cta_primary")}
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
              </a>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/15 text-[#F5F5F5]/70 font-medium rounded-full hover:border-white/40 hover:text-[#F5F5F5] transition-all duration-300"
              >
                {t("hero.cta_secondary")}
              </a>
            </div>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="mt-16 pt-10 border-t border-white/8 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={fadeInUp}>
                <p className="font-space font-bold text-4xl text-[#F5F5F5]">{stat.value}</p>
                <p className="mt-1 text-sm text-[#F5F5F5]/45 tracking-wide">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── WORK ─────────────────────────────────────────────────────────────── */}
      <section id="work" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          {/* Section header */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
          >
            <div>
              <motion.p variants={fadeIn} className="text-xs font-semibold uppercase tracking-widest text-[#FF4D00] mb-3">
                {t("work.label")}
              </motion.p>
              <motion.h2 variants={fadeInUp} className="font-space font-bold text-4xl md:text-5xl tracking-tight text-balance">
                {t("work.heading")}
              </motion.h2>
            </div>
            <motion.p variants={fadeIn} className="max-w-xs text-[#F5F5F5]/50 text-sm leading-relaxed">
              {t("work.sub")}
            </motion.p>
          </motion.div>

          {/* Bento grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={scaleIn}
                initial="rest"
                whileHover="hover"
                animate="rest"
                className={`group relative overflow-hidden rounded-2xl border border-white/8 bg-[#111111] cursor-pointer ${
                  project.size === "large" ? "md:col-span-1 aspect-[4/3]" : "aspect-[4/3]"
                }`}
              >
                {/* Image */}
                <motion.div variants={imageHover} className="absolute inset-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/30 to-transparent" />
                </motion.div>

                {/* Content overlay */}
                <div className="absolute inset-0 p-7 flex flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-xs font-medium text-[#F5F5F5]/80 border border-white/10">
                      {project.category}
                    </span>
                    <span className="text-xs text-[#F5F5F5]/40">{project.year}</span>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-xs text-[#FF4D00]/80 font-medium">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="font-space font-bold text-2xl md:text-3xl tracking-tight mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#F5F5F5]/55 leading-relaxed max-w-sm">
                      {project.description}
                    </p>
                    <div className="mt-4 inline-flex items-center gap-1 text-[#FF4D00] text-sm font-semibold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      View project <ArrowUpRight size={14} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────────────────────── */}
      <section id="about" className="py-24 md:py-32 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
            {/* Image side */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[3/4]">
                <img
                  src="https://holstvet.com/wp-content/uploads/2022/03/gloeckner-maren-01.jpg"
                  alt="Maren Holst, designer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/40 to-transparent" />
              </div>
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5, ease: "easeOut" }}
                className="absolute -bottom-6 -right-4 md:-right-8 bg-[#FF4D00] text-white rounded-2xl px-6 py-4 shadow-[0_8px_32px_rgba(255,77,0,0.35)]"
              >
                <p className="font-space font-bold text-3xl">8+</p>
                <p className="text-xs font-medium opacity-80 mt-0.5">Years designing</p>
              </motion.div>
            </motion.div>

            {/* Text side */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.p variants={fadeIn} className="text-xs font-semibold uppercase tracking-widest text-[#FF4D00] mb-4">
                {t("about.label")}
              </motion.p>
              <motion.h2 variants={fadeInUp} className="font-space font-bold text-4xl md:text-5xl tracking-tight leading-tight mb-6 text-balance">
                {t("about.heading")}
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-[#F5F5F5]/60 leading-relaxed mb-4">
                {t("about.para1")}
              </motion.p>
              <motion.p variants={fadeInUp} className="text-[#F5F5F5]/60 leading-relaxed mb-8">
                {t("about.para2")}
              </motion.p>

              {/* Skills */}
              <motion.div variants={staggerContainer} className="flex flex-wrap gap-2 mb-10">
                {["Figma", "Framer", "After Effects", "Blender", "Webflow", "Notion", "Principle", "Procreate"].map((skill) => (
                  <motion.span
                    key={skill}
                    variants={scaleIn}
                    className="px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-[#F5F5F5]/70"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>

              <motion.a
                variants={fadeInUp}
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group inline-flex items-center gap-2 text-[#FF4D00] font-semibold hover:gap-3 transition-all duration-200"
              >
                {t("about.cta")} <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────────────────────── */}
      <section id="services" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mb-14"
          >
            <motion.p variants={fadeIn} className="text-xs font-semibold uppercase tracking-widest text-[#FF4D00] mb-3">
              {t("services.label")}
            </motion.p>
            <motion.h2 variants={fadeInUp} className="font-space font-bold text-4xl md:text-5xl tracking-tight text-balance max-w-xl">
              {t("services.heading")}
            </motion.h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/8 rounded-2xl overflow-hidden border border-white/8"
          >
            {services.map((service) => (
              <motion.div
                key={service.id}
                variants={fadeInUp}
                whileHover={{ backgroundColor: "rgba(255,77,0,0.04)" }}
                className="bg-[#0A0A0A] p-8 md:p-10 transition-colors duration-300"
              >
                <div className="flex items-start justify-between mb-5">
                  <span className="font-space font-bold text-5xl text-[#FF4D00]/20 leading-none">
                    {service.number}
                  </span>
                  <ArrowUpRight size={18} className="text-[#F5F5F5]/20 mt-1" />
                </div>
                <h3 className="font-space font-bold text-2xl tracking-tight mb-3">
                  {service.title}
                </h3>
                <p className="text-[#F5F5F5]/55 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <ul className="flex flex-col gap-2">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-[#F5F5F5]/50">
                      <Check size={13} className="text-[#FF4D00] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mb-14"
          >
            <motion.p variants={fadeIn} className="text-xs font-semibold uppercase tracking-widest text-[#FF4D00] mb-3">
              {t("testimonials.label")}
            </motion.p>
            <motion.h2 variants={fadeInUp} className="font-space font-bold text-4xl md:text-5xl tracking-tight text-balance max-w-xl">
              {t("testimonials.heading")}
            </motion.h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={testimonial.id}
                variants={fadeInUp}
                whileHover={{ y: -4, transition: { duration: 0.3 } }}
                className={`rounded-2xl border border-white/8 bg-[#111111] p-7 flex flex-col gap-5 ${
                  i === 1 ? "md:mt-8" : ""
                }`}
              >
                {/* Stars */}
                <div className="flex gap-1">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} size={13} className="fill-[#FF4D00] text-[#FF4D00]" />
                  ))}
                </div>
                <p className="text-[#F5F5F5]/70 text-sm leading-relaxed flex-1">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/8">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover ring-1 ring-white/10"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#F5F5F5]">{testimonial.name}</p>
                    <p className="text-xs text-[#F5F5F5]/40">{testimonial.role}, {testimonial.company}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────────────────────── */}
      <section id="contact" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="relative rounded-3xl overflow-hidden border border-white/8 bg-[#111111] px-8 md:px-16 py-16 md:py-20">
            {/* Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[#FF4D00]/12 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
              {/* Left */}
              <motion.div
                variants={slideInLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-[#FF4D00] mb-4">
                  {t("contact.label")}
                </p>
                <h2 className="font-space font-bold text-4xl md:text-5xl tracking-tight leading-tight mb-6 text-balance">
                  {t("contact.heading")}
                </h2>
                <p className="text-[#F5F5F5]/55 leading-relaxed mb-8">
                  {t("contact.sub")}
                </p>
                <div className="flex flex-col gap-4">
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="inline-flex items-center gap-3 text-[#F5F5F5]/70 hover:text-[#FF4D00] transition-colors duration-200 text-sm"
                  >
                    <Mail size={16} />
                    {BRAND.email}
                  </a>
                  <span className="inline-flex items-center gap-3 text-[#F5F5F5]/70 text-sm">
                    <MapPin size={16} />
                    {BRAND.location}
                  </span>
                </div>
                <div className="mt-8 flex items-center gap-4">
                  <a href={BRAND.twitter} target="_blank" rel="noopener noreferrer" className="p-2 text-[#F5F5F5]/40 hover:text-[#FF4D00] transition-colors duration-200">
                    <Twitter size={18} />
                  </a>
                  <a href={BRAND.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 text-[#F5F5F5]/40 hover:text-[#FF4D00] transition-colors duration-200">
                    <Linkedin size={18} />
                  </a>
                  <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className="p-2 text-[#F5F5F5]/40 hover:text-[#FF4D00] transition-colors duration-200">
                    <Instagram size={18} />
                  </a>
                </div>
              </motion.div>

              {/* Right — form */}
              <motion.div
                variants={slideInRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
              >
                <ContactForm t={t} />
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

// ─── Contact form (isolated to manage state) ──────────────────────────────────
function ContactForm({ t }: { t: ReturnType<typeof useTranslations> }) {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [sent, setSent] = React.useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="flex flex-col items-center justify-center gap-4 py-16 text-center"
      >
        <div className="w-14 h-14 rounded-full bg-[#FF4D00]/15 flex items-center justify-center">
          <Check size={24} className="text-[#FF4D00]" />
        </div>
        <h3 className="font-space font-bold text-2xl">{t("contact.success_title")}</h3>
        <p className="text-[#F5F5F5]/55 text-sm max-w-xs">{t("contact.success_sub")}</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <label className="block text-xs font-medium text-[#F5F5F5]/50 uppercase tracking-widest mb-2">
          {t("contact.field_name")}
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="Your name"
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#F5F5F5]/25 focus:outline-none focus:border-[#FF4D00]/50 focus:ring-1 focus:ring-[#FF4D00]/30 transition-all duration-200"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-[#F5F5F5]/50 uppercase tracking-widest mb-2">
          {t("contact.field_email")}
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="your@email.com"
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#F5F5F5]/25 focus:outline-none focus:border-[#FF4D00]/50 focus:ring-1 focus:ring-[#FF4D00]/30 transition-all duration-200"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-[#F5F5F5]/50 uppercase tracking-widest mb-2">
          {t("contact.field_message")}
        </label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={5}
          placeholder="Tell me about your project..."
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#F5F5F5]/25 focus:outline-none focus:border-[#FF4D00]/50 focus:ring-1 focus:ring-[#FF4D00]/30 transition-all duration-200 resize-none"
        />
      </div>
      <motion.button
        type="submit"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full py-3.5 bg-[#FF4D00] text-white font-semibold rounded-xl hover:bg-[#FF4D00]/90 transition-colors duration-200 flex items-center justify-center gap-2"
      >
        {t("contact.submit")} <ArrowRight size={16} />
      </motion.button>
    </form>
  );
}
import React, { useState } from 'react';

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { navLinks, BRAND } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { MessageCircle as Twitter, Briefcase as Linkedin, Code2 as Github, Camera as Instagram } from 'lucide-react';

export default function Footer() {
  const pathname = usePathname();

  function handleAnchorClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    if (href.startsWith("#") && pathname === "/") {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }

  function getLinkHref(href: string) {
    if (href.startsWith("#")) {
      return pathname === "/" ? href : "/" + href;
    }
    return href;
  }

  const currentYear = 2025;

  return (
    <footer className="bg-[#0A0A0A] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8"
        >
          {/* Brand column */}
          <motion.div variants={fadeInUp} className="md:col-span-1">
            <Link
              href="/"
              className="font-space font-bold text-2xl tracking-tight text-[#F5F5F5] hover:text-[#FF4D00] transition-colors duration-200"
            >
              {BRAND.name}
              <span className="text-[#FF4D00]">.</span>
            </Link>
            <p className="mt-4 text-[#F5F5F5]/50 text-sm leading-relaxed max-w-xs">
              {BRAND.tagline}. Based in {BRAND.location}.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href={BRAND.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-[#F5F5F5]/40 hover:text-[#FF4D00] transition-colors duration-200"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href={BRAND.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-[#F5F5F5]/40 hover:text-[#FF4D00] transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-[#F5F5F5]/40 hover:text-[#FF4D00] transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={BRAND.dribbble}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-[#F5F5F5]/40 hover:text-[#FF4D00] transition-colors duration-200"
                aria-label="Dribbble"
              >
                <Github size={18} />
              </a>
            </div>
          </motion.div>

          {/* Nav links */}
          <motion.div variants={fadeInUp} className="md:col-span-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#F5F5F5]/30 mb-5">
              Navigation
            </p>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={getLinkHref(link.href)}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="text-sm text-[#F5F5F5]/60 hover:text-[#F5F5F5] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={fadeInUp} className="md:col-span-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#F5F5F5]/30 mb-5">
              Get in touch
            </p>
            <a
              href={`mailto:${BRAND.email}`}
              className="text-sm text-[#F5F5F5]/60 hover:text-[#FF4D00] transition-colors duration-200 block mb-3"
            >
              {BRAND.email}
            </a>
            <p className="text-sm text-[#F5F5F5]/40">{BRAND.location}</p>
            <Link
              href={getLinkHref("#contact")}
              onClick={(e) => handleAnchorClick(e, "#contact")}
              className="mt-6 inline-block px-5 py-2.5 border border-[#FF4D00] text-[#FF4D00] text-sm font-semibold rounded-full hover:bg-[#FF4D00] hover:text-white transition-all duration-200"
            >
              Start a project
            </Link>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs text-[#F5F5F5]/25">
            &copy; {currentYear} {BRAND.name}. All rights reserved.
          </p>
          <p className="text-xs text-[#F5F5F5]/25">
            Designed with intention. Built with precision.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
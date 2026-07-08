"use client";

import Link from "next/link";
import { siteConfig } from "@/data/site";

const socialLinks = [
  { label: "GitHub", href: siteConfig.social.github },
  { label: "LinkedIn", href: siteConfig.social.linkedin },
  { label: "Twitter", href: siteConfig.social.twitter },
  { label: "Email", href: `mailto:${siteConfig.email}` },
];

export default function Footer() {
  return (
    <footer id="contact" className="section-padding border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <Link href="/" className="text-lg font-bold tracking-[0.2em] uppercase">
            {siteConfig.name}
          </Link>
          <p className="text-muted text-sm mt-2">
            © {new Date().getFullYear()} Digital Craftsmanship. Engineered with AI.
          </p>
        </div>

        <div className="flex items-center gap-8">
          {socialLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-muted hover:text-white transition-colors duration-300"
              data-cursor="pointer"
              target={link.label !== "Email" ? "_blank" : undefined}
              rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

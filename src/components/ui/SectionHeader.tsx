"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeader({
  label,
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "mb-16 md:mb-20",
        align === "center" && "text-center",
        className
      )}
    >
      {label && (
        <span className="inline-block text-xs tracking-[0.3em] uppercase text-accent-cyan mb-4 font-medium">
          {label}
        </span>
      )}
      <h2 className="heading-section text-balance">{title}</h2>
      {subtitle && (
        <p className="text-body mt-4 max-w-2xl mx-auto text-balance">{subtitle}</p>
      )}
    </motion.div>
  );
}

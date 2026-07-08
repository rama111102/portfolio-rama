"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="Testimonials"
          title="Collaborative Praise"
          subtitle="Words from the people I've had the privilege to create alongside."
        />

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="glass glass-hover rounded-2xl p-8 flex flex-col"
            >
              <svg
                className="w-8 h-8 text-accent-purple/40 mb-6"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.29l1.28 1.532c-3.263 1.893-4.787 4.853-4.787 7.977 0 1.564.574 2.813 1.726 3.75L4.583 17.321zm13.834 0c-1.03-1.094-1.583-2.321-1.583-3.311 0-3.5 2.457-6.637 6.03-8.29l1.28 1.532c-3.263 1.893-4.787 4.853-4.787 7.977 0 1.564.574 2.813 1.726 3.75l-3.676-3.658z" />
              </svg>

              <blockquote className="text-sm md:text-base leading-relaxed text-white/80 italic flex-1 mb-8">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-4">
                <div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold bg-gradient-to-br",
                    t.gradient
                  )}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

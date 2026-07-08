"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "@/components/ui/SectionHeader";
import { philosophy, funFacts, siteConfig } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function About() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!timelineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".journey-line", {
        scaleY: 0,
        transformOrigin: "top",
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 70%",
          end: "bottom 30%",
          scrub: 1,
        },
      });

      gsap.utils.toArray<HTMLElement>(".journey-node").forEach((node) => {
        gsap.from(node, {
          scale: 0,
          opacity: 0,
          scrollTrigger: {
            trigger: node,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="About"
          title="The Story Behind the Craft"
          subtitle="A multidisciplinary journey through design, engineering, and creative technology."
        />

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-2xl md:text-3xl font-light leading-relaxed text-white/90 mb-8 text-balance">
              {siteConfig.tagline}
            </p>
            <p className="text-body mb-6">
              With over 8 years spanning product design, full-stack engineering, and AI
              architecture, I operate at the intersection where art meets algorithm. My work
              lives in the space between what&apos;s possible and what&apos;s memorable.
            </p>
            <p className="text-body">
              From architecting distributed AI systems to crafting award-winning brand
              experiences, every project is an opportunity to push the boundaries of digital
              expression.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {philosophy.map((item) => (
              <motion.div
                key={item.title}
                variants={itemVariants}
                className="glass glass-hover rounded-2xl p-6 md:p-8"
              >
                <h3 className="text-lg font-bold mb-2 gradient-text">{item.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div ref={timelineRef} className="mt-32">
          <SectionHeader
            title="Creative Interests"
            subtitle="Beyond the screen — passions that fuel the work."
          />

          <div className="relative max-w-3xl mx-auto">
            <div className="journey-line absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-blue via-accent-purple to-accent-cyan" />

            <div className="space-y-12">
              {funFacts.map((fact, i) => (
                <motion.div
                  key={fact}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`journey-node relative flex items-center ${
                    i % 2 === 0 ? "justify-start pr-[55%]" : "justify-end pl-[55%]"
                  }`}
                >
                  <div className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gradient-primary shadow-glow" />
                  <div className="glass rounded-xl px-6 py-4">
                    <p className="text-sm font-medium">{fact}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

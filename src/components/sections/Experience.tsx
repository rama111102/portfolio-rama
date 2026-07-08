"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "@/components/ui/SectionHeader";
import { experiences } from "@/data/experience";

gsap.registerPlugin(ScrollTrigger);

function ExperienceCard({
  exp,
  index,
}: {
  exp: (typeof experiences)[0];
  index: number;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: exp.side === "left" ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className={`relative w-full md:w-[calc(50%-2rem)] ${
        exp.side === "left" ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
      }`}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      <div className="absolute top-8 hidden md:block w-8 h-px bg-white/10"
        style={exp.side === "left" ? { right: 0 } : { left: 0 }}
      />

      <motion.div
        layout
        className="glass glass-hover rounded-2xl p-6 md:p-8 cursor-pointer"
        data-cursor="pointer"
      >
        <span className="text-xs tracking-widest uppercase text-accent-cyan font-medium">
          {exp.period}
        </span>
        <h3 className="text-xl md:text-2xl font-bold mt-2 mb-1">{exp.title}</h3>
        <p className="text-muted text-sm mb-4">{exp.company}</p>
        <p className="text-sm text-muted leading-relaxed">{exp.description}</p>

        <motion.div
          initial={false}
          animate={{
            height: isExpanded ? "auto" : 0,
            opacity: isExpanded ? 1 : 0,
            marginTop: isExpanded ? 16 : 0,
          }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <ul className="space-y-2 pt-4 border-t border-white/[0.06]">
            {exp.achievements.map((achievement) => (
              <li key={achievement} className="flex items-start gap-3 text-sm text-muted">
                <span className="text-accent-purple mt-1">◆</span>
                {achievement}
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!timelineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".exp-line", {
        scaleY: 0,
        transformOrigin: "top",
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 70%",
          end: "bottom 30%",
          scrub: 1,
        },
      });
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Journey"
          title="Engineering Journey"
          subtitle="A timeline of growth, innovation, and creative problem-solving."
        />

        <div ref={timelineRef} className="relative">
          <div className="exp-line absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 hidden md:block">
            <div className="w-full h-full bg-gradient-to-b from-accent-blue via-accent-purple to-accent-cyan" />
          </div>

          <div className="space-y-12 md:space-y-0">
            {experiences.map((exp, i) => (
              <div key={exp.id} className="relative md:py-8">
                <div className="absolute left-1/2 top-8 -translate-x-1/2 hidden md:flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    className="w-4 h-4 rounded-full bg-gradient-primary shadow-glow z-10"
                  />
                </div>
                <ExperienceCard exp={exp} index={i} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

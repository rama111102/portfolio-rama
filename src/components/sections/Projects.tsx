"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import { projects, projectCategories, type ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";

function ProjectCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative flex-shrink-0 w-[85vw] md:w-[45vw] lg:w-[38vw]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-cursor="pointer"
    >
      <Link href={`/projects/${project.slug}`} className="block">
        <div className="relative overflow-hidden rounded-2xl aspect-[16/10] mb-6">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 85vw, 40vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60" />

          <motion.div
            initial={false}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 flex items-end p-6"
          >
            <div className="glass rounded-xl p-4 w-full">
              <p className="text-sm text-muted leading-relaxed">{project.description}</p>
              <div className="flex gap-2 mt-3">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 rounded-full border border-white/10 text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <div
            className="absolute top-4 right-4 w-2 h-2 rounded-full"
            style={{ backgroundColor: project.color, boxShadow: `0 0 20px ${project.color}` }}
          />
        </div>

        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl md:text-2xl font-bold mb-1 group-hover:gradient-text transition-all duration-300">
              {project.title}
            </h3>
            <p className="text-sm text-muted">{project.subtitle}</p>
          </div>
          <motion.span
            animate={{ x: isHovered ? 4 : 0 }}
            className="text-sm text-accent-cyan mt-1"
          >
            Case Study →
          </motion.span>
        </div>
      </Link>
    </motion.article>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const scrollRef = useRef<HTMLDivElement>(null);

  const filtered =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.6;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
          <SectionHeader
            label="Work"
            title="Featured Projects"
            subtitle="Selected works spanning product design, AI systems, and brand experiences."
            align="left"
            className="mb-0"
          />
          <Link
            href="#projects"
            className="text-sm text-accent-cyan hover:text-white transition-colors whitespace-nowrap"
            data-cursor="pointer"
          >
            All Research Papers →
          </Link>
        </div>

        <div className="flex flex-wrap gap-3 mb-12">
          {projectCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "px-5 py-2 rounded-full text-sm transition-all duration-300",
                activeCategory === cat.id
                  ? "bg-gradient-primary text-white shadow-glow"
                  : "glass text-muted hover:text-white"
              )}
              data-cursor="pointer"
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative">
          <div className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 gap-2">
            <button
              onClick={() => scroll("left")}
              className="glass w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
              aria-label="Scroll left"
              data-cursor="pointer"
            >
              ←
            </button>
            <button
              onClick={() => scroll("right")}
              className="glass w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
              aria-label="Scroll right"
              data-cursor="pointer"
            >
              →
            </button>
          </div>

          <div
            ref={scrollRef}
            className="flex gap-8 overflow-x-auto hide-scrollbar pb-4 -mx-6 px-6 md:-mx-0 md:px-0"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <ProjectCard key={project.slug} project={project} index={i} />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

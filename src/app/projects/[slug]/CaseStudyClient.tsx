"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import Button from "@/components/ui/Button";

export default function CaseStudyClient({ project }: { project: Project }) {
  return (
    <article className="min-h-screen pt-32 pb-24">
      <div className="section-padding max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-white transition-colors mb-12"
            data-cursor="pointer"
          >
            ← Back to Projects
          </Link>

          <span className="text-xs tracking-[0.3em] uppercase text-accent-cyan block mb-4">
            {project.year} · {project.role}
          </span>

          <h1 className="heading-display mb-4">{project.title}</h1>
          <p className="text-xl text-muted mb-12">{project.subtitle}</p>

          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-16">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </div>

          <div className="grid md:grid-cols-3 gap-12 mb-16">
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold mb-6">Overview</h2>
              <p className="text-body leading-relaxed">{project.longDescription}</p>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-xs tracking-widest uppercase text-muted mb-3">Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1.5 rounded-full glass"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              {(project.liveUrl || project.sourceUrl) && (
                <div className="flex flex-col gap-3">
                  {project.liveUrl && (
                    <Button href={project.liveUrl}>Live Demo</Button>
                  )}
                  {project.sourceUrl && (
                    <Button href={project.sourceUrl} variant="ghost">
                      View Source
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-8">Key Highlights</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {project.highlights.map((highlight, i) => (
                <motion.div
                  key={highlight}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-xl p-6"
                >
                  <span
                    className="text-2xl font-bold gradient-text block mb-2"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm text-muted leading-relaxed">{highlight}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </article>
  );
}

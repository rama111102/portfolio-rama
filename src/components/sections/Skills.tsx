"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import {
  skillCategories,
  skillConstellation,
  constellationConnections,
} from "@/data/skills";

function SkillBubble({
  node,
  isActive,
  onHover,
}: {
  node: (typeof skillConstellation)[0];
  isActive: boolean;
  onHover: (id: string | null) => void;
}) {
  return (
    <motion.button
      className="absolute rounded-full flex items-center justify-center font-medium text-xs cursor-pointer border border-white/10 transition-colors duration-300"
      style={{
        left: `${node.x}%`,
        top: `${node.y}%`,
        width: node.size,
        height: node.size,
        backgroundColor: isActive ? `${node.color}30` : `${node.color}15`,
        boxShadow: isActive ? `0 0 30px ${node.color}40` : "none",
        transform: "translate(-50%, -50%)",
      }}
      animate={{
        y: [0, -8, 0],
        scale: isActive ? 1.15 : 1,
      }}
      transition={{
        y: { duration: 3 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" },
        scale: { duration: 0.3 },
      }}
      onMouseEnter={() => onHover(node.id)}
      onMouseLeave={() => onHover(null)}
      data-cursor="pointer"
      aria-label={node.name}
    >
      <span className="text-[10px] md:text-xs">{node.name}</span>
    </motion.button>
  );
}

export default function Skills() {
  const [activeNode, setActiveNode] = useState<string | null>(null);

  const activeConnections = activeNode
    ? constellationConnections.filter(([a, b]) => a === activeNode || b === activeNode)
    : [];

  return (
    <section id="skills" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="Expertise"
          title="Technical Stack"
          subtitle="A constellation of technologies powering creative digital experiences."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="glass glass-hover rounded-2xl p-6 md:p-8 group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-6 transition-shadow duration-300 group-hover:shadow-glow"
                style={{ backgroundColor: `${cat.color}20` }}
              >
                {cat.icon}
              </div>
              <h3 className="text-lg font-bold mb-4">{cat.title}</h3>
              <ul className="space-y-3">
                {cat.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-3 text-sm text-muted">
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: cat.color }}
                    />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="relative">
          <h3 className="text-center text-sm tracking-[0.3em] uppercase text-muted mb-8">
            Skill Constellation
          </h3>
          <div className="relative w-full aspect-[2/1] max-w-4xl mx-auto">
            <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
              {constellationConnections.map(([a, b]) => {
                const nodeA = skillConstellation.find((n) => n.id === a)!;
                const nodeB = skillConstellation.find((n) => n.id === b)!;
                const isActive = activeConnections.some(
                  ([ca, cb]) => (ca === a && cb === b) || (ca === b && cb === a)
                );
                return (
                  <line
                    key={`${a}-${b}`}
                    x1={`${nodeA.x}%`}
                    y1={`${nodeA.y}%`}
                    x2={`${nodeB.x}%`}
                    y2={`${nodeB.y}%`}
                    stroke={isActive ? "#4F46E5" : "rgba(255,255,255,0.06)"}
                    strokeWidth={isActive ? 2 : 1}
                    className="transition-all duration-300"
                  />
                );
              })}
            </svg>

            {skillConstellation.map((node) => (
              <SkillBubble
                key={node.id}
                node={node}
                isActive={activeNode === node.id}
                onHover={setActiveNode}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

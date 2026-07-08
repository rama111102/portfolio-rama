"use client";

import { motion } from "framer-motion";

const shapes = [
  { className: "top-[15%] left-[8%] w-16 h-16 border-accent-blue/20", delay: 0 },
  { className: "top-[25%] right-[12%] w-8 h-8 bg-accent-purple/10 rounded-full", delay: 0.5 },
  { className: "bottom-[30%] left-[15%] w-12 h-12 border-accent-cyan/15 rotate-45", delay: 1 },
  { className: "top-[60%] right-[20%] w-20 h-20 border-accent-purple/10 rounded-full", delay: 1.5 },
  { className: "bottom-[20%] right-[8%] w-6 h-6 bg-accent-blue/15", delay: 2 },
];

export default function FloatingElements() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden" aria-hidden="true">
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          className={`absolute border ${shape.className}`}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
            y: [0, -30, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            delay: shape.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

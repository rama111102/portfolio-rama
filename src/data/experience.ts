export interface Experience {
  id: string;
  period: string;
  title: string;
  company: string;
  description: string;
  achievements: string[];
  side: "left" | "right";
}

export const experiences: Experience[] = [
  {
    id: "1",
    period: "2022 — Present",
    title: "Senior AI Engineer",
    company: "SynthTech Systems",
    description:
      "Leading the design and development of AI-driven operating systems and distributed computing clusters for enterprise clients.",
    achievements: [
      "Architected SynthOS — processing 2M+ inference requests daily",
      "Built real-time neural visualization engine used by 50K developers",
      "Led cross-functional team of 12 engineers and designers",
    ],
    side: "left",
  },
  {
    id: "2",
    period: "2020 — 2022",
    title: "Full Stack Developer",
    company: "Matrix Cloud Services",
    description:
      "Designed and built cloud-native applications with focus on performance, scalability, and exceptional user experience.",
    achievements: [
      "Reduced API latency by 60% through architectural redesign",
      "Created design system adopted across 8 product teams",
      "Shipped 15+ features with zero critical production incidents",
    ],
    side: "right",
  },
  {
    id: "3",
    period: "2018 — 2020",
    title: "Software Engineer",
    company: "CoreLogic Labs",
    description:
      "Developed data visualization tools and interactive dashboards for research teams analyzing complex datasets.",
    achievements: [
      "Built visualization platform featured in Nature Computational Science",
      "Mentored 4 junior developers through structured onboarding",
      "Open-sourced core rendering library — 2K+ GitHub stars",
    ],
    side: "left",
  },
];

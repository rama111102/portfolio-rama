export type ProjectCategory = "all" | "product" | "brand" | "ai" | "experimental";

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  category: ProjectCategory;
  tags: string[];
  image: string;
  color: string;
  year: string;
  role: string;
  liveUrl?: string;
  sourceUrl?: string;
  highlights: string[];
}

export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "product", label: "Product" },
  { id: "brand", label: "Brand" },
  { id: "ai", label: "AI & ML" },
  { id: "experimental", label: "Experimental" },
];

export const projects: Project[] = [
  {
    slug: "synthos-dashboard",
    title: "SynthOS Dashboard",
    subtitle: "AI Operating System Interface",
    description:
      "A next-generation dashboard for managing distributed AI clusters with real-time neural network visualization.",
    longDescription:
      "SynthOS Dashboard reimagines how engineers interact with AI infrastructure. Built from the ground up with a focus on information density without sacrificing clarity, the interface uses adaptive layouts that respond to system load and user behavior patterns.",
    category: "ai",
    tags: ["React", "TypeScript", "Three.js", "WebGL"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
    color: "#4F46E5",
    year: "2024",
    role: "Lead Designer & Engineer",
    liveUrl: "#",
    sourceUrl: "#",
    highlights: [
      "Real-time 3D cluster visualization",
      "Sub-100ms data refresh pipeline",
      "Adaptive dark/light theming engine",
      "WCAG 2.1 AA accessibility compliance",
    ],
  },
  {
    slug: "nebula-cluster",
    title: "Nebula Cluster",
    subtitle: "Distributed Computing Platform",
    description:
      "Visual identity and interaction design for a cloud-native distributed computing platform serving 50K+ developers.",
    longDescription:
      "Nebula Cluster needed a brand that communicated both power and approachability. We developed a complete design system with custom iconography, motion principles, and a component library that scaled across marketing and product surfaces.",
    category: "product",
    tags: ["Next.js", "Figma", "GSAP", "Node.js"],
    image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?w=1200&q=80",
    color: "#A855F7",
    year: "2024",
    role: "Creative Director",
    liveUrl: "#",
    highlights: [
      "Complete design system with 200+ components",
      "40% increase in developer onboarding completion",
      "Awarded Site of the Day — Awwwards",
    ],
  },
  {
    slug: "prism-brand",
    title: "Prism Identity",
    subtitle: "Brand Experience System",
    description:
      "End-to-end brand identity for a fintech startup — from logo to motion language to product UI.",
    longDescription:
      "Prism needed to stand out in a crowded fintech landscape. We crafted an identity rooted in light refraction metaphors, creating a flexible system that works across digital and physical touchpoints.",
    category: "brand",
    tags: ["Branding", "Motion", "Print", "Web"],
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&q=80",
    color: "#06B6D4",
    year: "2023",
    role: "Brand Strategist & Designer",
    highlights: [
      "Modular identity system with 12 sub-brands",
      "Custom variable font family",
      "Motion design language documentation",
    ],
  },
  {
    slug: "echo-ai",
    title: "Echo AI",
    subtitle: "Conversational Intelligence",
    description:
      "An experimental AI interface that transforms complex data queries into visual, conversational experiences.",
    longDescription:
      "Echo AI explores the frontier of human-AI interaction. Instead of chat bubbles, responses manifest as living visualizations — charts morph, data flows animate, and insights emerge through choreographed motion.",
    category: "experimental",
    tags: ["Python", "LangChain", "D3.js", "WebSockets"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80",
    color: "#4F46E5",
    year: "2023",
    role: "AI Experience Designer",
    liveUrl: "#",
    highlights: [
      "Novel visualization-first interaction paradigm",
      "Open-sourced core rendering engine",
      "Featured in AI Design Summit 2023",
    ],
  },
  {
    slug: "flux-commerce",
    title: "Flux Commerce",
    subtitle: "Immersive Shopping Experience",
    description:
      "A magazine-style e-commerce platform with editorial layouts, scroll-driven storytelling, and AR try-on.",
    longDescription:
      "Flux Commerce challenges the template-driven e-commerce paradigm. Each product page is a curated editorial experience with parallax storytelling, immersive photography, and seamless AR integration.",
    category: "product",
    tags: ["Next.js", "Shopify", "Three.js", "AR"],
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80",
    color: "#A855F7",
    year: "2023",
    role: "Full-Stack Creative",
    liveUrl: "#",
    highlights: [
      "3.2x average session duration vs. industry",
      "Scroll-driven product storytelling engine",
      "WebXR AR try-on integration",
    ],
  },
  {
    slug: "vertex-labs",
    title: "Vertex Labs",
    subtitle: "Research Visualization Platform",
    description:
      "Interactive data visualization platform for a research lab studying protein folding with ML models.",
    longDescription:
      "Vertex Labs transforms complex molecular data into explorable 3D environments. Researchers can manipulate protein structures in real-time, annotate findings, and share interactive snapshots with collaborators worldwide.",
    category: "ai",
    tags: ["Three.js", "Python", "WebGL", "D3.js"],
    image: "https://images.unsplash.com/photo-1532187863486-abf9db5811f6?w=1200&q=80",
    color: "#06B6D4",
    year: "2022",
    role: "Visualization Engineer",
    sourceUrl: "#",
    highlights: [
      "Real-time molecular dynamics rendering",
      "Collaborative annotation system",
      "Published in Nature Computational Science",
    ],
  },
];

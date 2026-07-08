export interface SkillNode {
  id: string;
  name: string;
  category: string;
  x: number;
  y: number;
  size: number;
  color: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  skills: string[];
  color: string;
}

export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    title: "Back-end Engineering",
    icon: "⚡",
    skills: ["Rust", "Go", "Node.js", "PostgreSQL"],
    color: "#4F46E5",
  },
  {
    id: "ai",
    title: "AI & ML Ops",
    icon: "🧠",
    skills: ["PyTorch", "LangChain", "NVIDIA CUDA", "Model Quantization"],
    color: "#A855F7",
  },
  {
    id: "infra",
    title: "Infrastructure",
    icon: "☁️",
    skills: ["AWS / GCP", "Kubernetes", "Docker", "Terraform"],
    color: "#06B6D4",
  },
  {
    id: "frontend",
    title: "Frontend / UI",
    icon: "✦",
    skills: ["React / Next.js", "Tailwind CSS", "Three.js / WebGL", "Framer Motion"],
    color: "#4F46E5",
  },
];

export const skillConstellation: SkillNode[] = [
  { id: "react", name: "React", category: "frontend", x: 50, y: 30, size: 48, color: "#4F46E5" },
  { id: "next", name: "Next.js", category: "frontend", x: 72, y: 25, size: 40, color: "#A855F7" },
  { id: "three", name: "Three.js", category: "frontend", x: 85, y: 45, size: 36, color: "#06B6D4" },
  { id: "ts", name: "TypeScript", category: "frontend", x: 65, y: 50, size: 44, color: "#4F46E5" },
  { id: "python", name: "Python", category: "ai", x: 30, y: 40, size: 42, color: "#A855F7" },
  { id: "pytorch", name: "PyTorch", category: "ai", x: 18, y: 55, size: 38, color: "#06B6D4" },
  { id: "rust", name: "Rust", category: "backend", x: 40, y: 65, size: 40, color: "#4F46E5" },
  { id: "go", name: "Go", category: "backend", x: 55, y: 72, size: 36, color: "#A855F7" },
  { id: "k8s", name: "K8s", category: "infra", x: 75, y: 68, size: 34, color: "#06B6D4" },
  { id: "aws", name: "AWS", category: "infra", x: 88, y: 60, size: 38, color: "#4F46E5" },
  { id: "figma", name: "Figma", category: "design", x: 25, y: 22, size: 36, color: "#A855F7" },
  { id: "gsap", name: "GSAP", category: "frontend", x: 45, y: 48, size: 32, color: "#06B6D4" },
];

export const constellationConnections: [string, string][] = [
  ["react", "next"],
  ["react", "ts"],
  ["next", "three"],
  ["ts", "gsap"],
  ["python", "pytorch"],
  ["rust", "go"],
  ["k8s", "aws"],
  ["react", "figma"],
  ["python", "rust"],
  ["three", "gsap"],
];

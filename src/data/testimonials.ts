export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
  gradient: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote:
      "Alex doesn't just write code — he composes digital symphonies. The SynthOS dashboard he built transformed how our entire engineering org thinks about AI infrastructure.",
    name: "Sarah Chen",
    role: "CTO, SynthTech Systems",
    initials: "SC",
    gradient: "from-accent-blue to-accent-purple",
  },
  {
    id: "2",
    quote:
      "Working with Alex on Nebula Cluster was a masterclass in creative collaboration. His ability to translate complex systems into intuitive experiences is unmatched.",
    name: "Marcus Webb",
    role: "VP Product, Matrix Cloud",
    initials: "MW",
    gradient: "from-accent-purple to-accent-cyan",
  },
  {
    id: "3",
    quote:
      "The Vertex Labs visualization platform Alex engineered didn't just meet our research needs — it redefined what's possible in scientific data exploration.",
    name: "Dr. Elena Vasquez",
    role: "Director, CoreLogic Labs",
    initials: "EV",
    gradient: "from-accent-cyan to-accent-blue",
  },
];

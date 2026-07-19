import type { Work } from "./Work.types";

export const works: Work[] = [
  {
    id: "portfolio-platform",
    title: "Portfolio Platform",
    description:
      "A production-quality portfolio platform showcasing architecture, reusable components, motion design, and engineering practices.",

    category: "personal",

    featured: true,

    technologies: [
      { name: "Next.js" },
      { name: "Nest.js" },
      { name: "React" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
    ],

    media: [
      {
        src: "/cms.png",
        alt: "Portfolio Platform",
      },
    ],

    links: [
      {
        label: "GitHub",
        url: "#",
      },
      {
        label: "Live Demo",
        url: "#",
      },
    ],
  },
];
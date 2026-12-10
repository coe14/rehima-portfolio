import type { Project } from "../types/portfolio";

export const PROJECTS: Project[] = [
  {
    id: "afyahomecare",
    title: "AfyaHomeCare",
    subtitle: "Full-Stack Home Healthcare Platform",
    description:
      "Web platform designed to connect patients with licensed doctors and nurses for home-based care coordination.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express"],
    highlights: [
      "Structured frontend and backend workflows for patient-provider care requests",
      "Built with strict TypeScript types for predictable state and API handling",
      "Designed modular UI sections for clarity and responsiveness",
    ],
    githubUrl: "https://github.com/coe14/afya",
    category: "Full-Stack MERN",
  },
  {
    id: "hudhud-restaurant",
    title: "HUDHUD Restaurant",
    subtitle: "Online Food Ordering & Takeaway App",
    description:
      "Full-stack restaurant ordering and takeaway web application featuring a cart workflow and cloud database persistence.",
    techStack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB Atlas",
    ],
    highlights: [
      "Implemented interactive cart management and order flow",
      "Connected Express REST APIs to MongoDB Atlas",
      "Deployed frontend experience with Vercel",
    ],
    githubUrl: "https://github.com/coe14/hudhud-restaurant",
    category: "Full-Stack MERN",
  },
  {
    id: "rim-car-rental",
    title: "RIM Car Rental",
    subtitle: "Vehicle Catalog & Rental Backend",
    description:
      "Full-stack car rental application backed by Express and Mongoose with a seeded catalog of 20 vehicles.",
    techStack: ["Node.js", "Express", "Mongoose", "MongoDB", "JavaScript"],
    highlights: [
      "Seeded a structured catalog of 20 vehicles for testing and browsing",
      "Modeled rental entities and queries cleanly with Mongoose schemas",
      "Collaborated on repository code and project documentation",
    ],
    githubUrl: "https://github.com/coe14/rim-car-rental",
    category: "Full-Stack MERN",
  },
  {
    id: "merchant-pulse",
    title: "Merchant Pulse",
    subtitle: "Merchant Operations & Sales Dashboard",
    description:
      "Responsive dashboard built with React and TypeScript to track orders, revenue, products, and customer activity.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
    highlights: [
      "Organized operational metrics across orders, revenue, products, and customers",
      "Built reusable dashboard cards with TypeScript interfaces",
      "Deployed to GitHub and Vercel",
    ],
    githubUrl: "https://github.com/coe14/merchant-pulse",
    category: "Frontend & Dashboard",
  },
];

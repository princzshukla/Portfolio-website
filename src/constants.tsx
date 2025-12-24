import type { Project, Skill } from "./types.ts";

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "MERN E-Commerce",
    description:
      "A fullstack shopping website with robust user authentication, product management, and cart functionality.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    link: "https://github.com/princzshukla",
    category: "Fullstack",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTctB7Rg7feJYrglOpvaYBpUjG1fbfH6g0SpA&s",
  },
  {
    id: "2",
    title: "YouTube Core Engine",
    description:
      "A high-performance backend architectural clone of YouTube featuring video uploads, processing, and user interaction APIs.",
    tech: ["Node.js", "Express", "Cloudinary", "Mongoose"],
    link: "https://github.com/princzshukla",
    category: "Backend",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRToCqxICbwK093X34wislmxRwISMklGLP49A&s",
  },
  {
    id: "3",
    title: "SpendWise Tracker",
    description:
      "Comprehensive expense tracking application with detailed analytics and visualization of financial data.",
    tech: ["React", "TypeScript", "Chart.js", "Node.js"],
    link: "https://github.com/princzshukla",
    category: "Fullstack",
    image: "https://picsum.photos/seed/expense/800/600",
  },
  {
    id: "4",
    title: "E-Comm API Ecosystem",
    description:
      "A dedicated backend for a shopping platform focusing on scalability, secure payments, and order processing.",
    tech: ["Node.js", "Express", "mongoDB", "jwt", "Bcrypt"],
    link: "https://github.com/princzshukla",
    category: "Backend",
    image: "https://picsum.photos/seed/api/800/600",
  },
  {
    id: "5",
    title: "FastTag Web App",
    description:
      "Modern frontend interface for a Fastag management system, featuring real-time balance tracking and recharge interfaces.",
    tech: ["React", "Tailwind CSS", "Redux Toolkit"],
    link: "https://github.com/princzshukla",
    category: "Frontend",
    image: "https://picsum.photos/seed/tag/800/600",
  },
];

export const SKILLS: Skill[] = [
  { name: "React", icon: "fa-brands fa-react", category: "Frontend" },
  { name: "TypeScript", icon: "fa-solid fa-code", category: "Language" },
  { name: "Node.js", icon: "fa-brands fa-node-js", category: "Backend" },
  { name: "Express", icon: "fa-solid fa-server", category: "Backend" },
  { name: "MongoDB", icon: "fa-solid fa-database", category: "Backend" },
  { name: "Tailwind CSS", icon: "fa-solid fa-palette", category: "Frontend" },
  { name: "Git & GitHub", icon: "fa-brands fa-github", category: "Tools" },
  { name: "Redux", icon: "fa-solid fa-box", category: "Frontend" },
];

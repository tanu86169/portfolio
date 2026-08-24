import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaNodeJs,
  FaGithub,
} from "react-icons/fa";
import { ShoppingCart } from "lucide-react";
import {
  SiTailwindcss,
  SiExpress,
  SiPostman,
  SiMongodb,
  SiVite,
} from "react-icons/si";

import { FaBolt } from "react-icons/fa";

// ─── Tech Stack ──────────────────────────────────────────────────────────────
export const techStack = [
  {
    name: "HTML5",
    color: "#E34F26",
    icon: <FaHtml5 color="#E34F26" size={40} />,
  },

  {
    name: "CSS3",
    color: "#1572B6",
    icon: <FaCss3Alt color="#1572B6" size={40} />,
  },

  {
    name: "JavaScript",
    color: "#F7DF1E",
    icon: <FaJs color="#F7DF1E" size={40} />,
  },

  {
    name: "React JS",
    color: "#61DAFB",
    icon: <FaReact color="#61DAFB" size={40} />,
  },

  {
    name: "Tailwind CSS",
    color: "#06B6D4",
    icon: <SiTailwindcss color="#06B6D4" size={40} />,
  },

  {
    name: "Bootstrap",
    color: "#7952B3",
    icon: <FaBootstrap color="#7952B3" size={40} />,
  },

  {
    name: "Node.js",
    color: "#339933",
    icon: <FaNodeJs color="#339933" size={40} />,
  },

  {
    name: "Express.js",
    color: "#ffffff",
    icon: <SiExpress color="#ffffff" size={40} />,
  },

  {
    name: "MongoDB",
    color: "#47A248",
    icon: <SiMongodb color="#47A248" size={40} />,
  },

  {
    name: "GitHub",
    color: "#ffffff",
    icon: <FaGithub color="#ffffff" size={40} />,
  },

  {
    name: "Postman",
    color: "#FF6C37",
    icon: <SiPostman color="#FF6C37" size={40} />,
  },

  {
    name: "Vite",
    color: "#646CFF",
    icon: <SiVite color="#646CFF" size={40} />,
  },
];

// ─── Projects ────────────────────────────────────────────────────────────────
export const projects = [
  {
    title: "Estailo Jewelry Store",
    description:
      "A polished e-commerce experience for discovering jewelry and fashion accessories, with curated collections and shopping flows.",
    tech: ["React", "Vite", "E-commerce", "Responsive UI"],
    emoji: <ShoppingCart size={40} />,
    image: "/e-commerce-theme.png",
    live: "https://estailo.vercel.app/",
    github: "https://github.com/tanu86169",
    featured: true,
  },
  {
    title: "Forever E-Commerce",
    description:
      "Full-stack e-commerce platform with cart, payments, and admin dashboard.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    emoji: <ShoppingCart size={40} />,
   image: "/e-commerce-theme.png",
    live: "https://e-commerce-eta-cyan.vercel.app/",
    github: "https://github.com/tanu86169"
  },

  {
    title: "TaskFlow Dashboard",
    description:
      "Project management app with drag-and-drop kanban boards.",
    tech: ["React", "Tailwind", "Firebase"],
    emoji: "📋",
    image: "/e-commerce-theme.png",
    live: "https://portfolio.vercel.app/",
    github: "https://github.com/tanu86169"
  },

  {
    title: "DevBlog Platform",
    description:
      "Modern blogging platform with markdown support.",
    tech: ["React", "MongoDB", "Express", "Vite"],
    emoji: "✍️",
     image: "/e-commerce-theme.png",
    live: "https://portfolio.vercel.app/",
    github: "https://github.com/tanu86169"
  },

  {
    title: "WeatherNow App",
    description:
      "Real-time weather application with forecasts and animations.",
    tech: ["JavaScript", "CSS3", "API"],
    emoji: "🌤️",
     image: "/weather-app.png",
    live: "https://weather-app-five-liart-60.vercel.app/",
    github: "https://github.com/tanu86169"
  },
];

// ─── Certificates ────────────────────────────────────────────────────────────
export const certificates = [
  {
    title: "React - The Complete Guide",
    issuer: "Udemy",
    year: "2024",
    category: "Frontend",
  },

  {
    title: "Full Stack Web Development",
    issuer: "Coursera",
    year: "2024",
    category: "Full Stack",
  },

  {
    title: "JavaScript Algorithms & DS",
    issuer: "freeCodeCamp",
    year: "2023",
    category: "JavaScript",
  },
];

// ─── Skills ──────────────────────────────────────────────────────────────────
export const skills = [
  { skill: "React.js", pct: 90, color: "#61DAFB" },

  { skill: "HTML / CSS / Tailwind", pct: 95, color: "#EAB308" },

  { skill: "JavaScript", pct: 85, color: "#F7DF1E" },

  { skill: "Node.js / Express", pct: 70, color: "#339933" },

  { skill: "MongoDB", pct: 65, color: "#47A248" },

  { skill: "UI/UX Design", pct: 80, color: "#A855F7" },
];

// ─── Nav Links ───────────────────────────────────────────────────────────────
export const navLinks = [
  "home",
  "about",
  "tech",
  "projects",
  "certificates",
  "contact",
];

// ─── Typewriter Roles ────────────────────────────────────────────────────────
export const roles = [
  "Frontend Developer",
  "React Developer",
  "UI/UX Enthusiast",
  "Full Stack Learner",
];
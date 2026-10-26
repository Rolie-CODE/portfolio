import prj1a from "@/assets/prj1.1.png";
import prj3a from "@/assets/prj3a.png";
import prj4a from "@/assets/prj4a.png";
import prj5a from "@/assets/prj5a.png";
import prj6a from "@/assets/prj6a.png";
import prj7a from "@/assets/prj7a.png";
import luxid from "@/assets/luxid.png";

export const projects = [
  {
    id: 1,
    name: "Luxid",
    description:
      "Build high-performant full-stack web applications with the AVE architecture. Modern PHP made beautiful with Nova Component, Rocket ORM, and Juice CLI.",
    image: luxid,
    technologies: ["PHP"],
    timeline: "11 months",
    status: "Live",
    languages: ["PHP"],
    liveUrl: "https://luxid.dev",
    githubUrl: "https://github.com/LuxidDev",
  },
  {
    id: 2,
    name: "PhoeniX Mall",
    description:
      "E-commerce platform for buying and selling products with real-time inventory management.",
    image: prj3a,
    technologies: [
      "React",
      "TypeScript",
      "TailWindCSS",
      "Rust(Salvo)",
      "PostgreSQL",
      "Redis",
    ],
    timeline: "4 months",
    status: "Live",
    languages: ["TypeScript", "Rust"],
    liveUrl: "https://phoenix-ecommerce.onrender.com/",
  },
  {
    id: 3,
    name: "Dr. Ana International Dental Clinic",
    description:
      "A professional website for Dr. Ana’s clinic featuring a seamless patient booking system and an intuitive admin dashboard for managing appointments and patient messages efficiently.",
    image: prj1a,
    technologies: ["ReactJS", "TailWindCSS", "AdonisJS", "PostgreSQL"],
    timeline: "2 weeks",
    status: "Live",
    languages: ["TypeScript"],
    liveUrl: "https://phoenix-ecommerce.onrender.com/",
  },
  {
    id: 4,
    name: "Portfolio Website",
    description:
      "A personal portfolio website showcasing my projects, skills, and experience.",
    image: prj4a,
    technologies: [
      "React",
      "TypeScript",
      "TailWindCSS",
      "Fiber(GO)",
      "PostgreSQL",
    ],
    timeline: "1 month",
    status: "Live",
    languages: ["TypeScript", "GoLang", "HTML/CSS"],
    liveUrl: "https://jhayonline.dev",
  },
  {
    id: 5,
    name: "iCAMPUS System",
    description:
      "A comprehensive campus management system for tertiary institutions, colleges and universities.",
    image: prj5a,
    technologies: ["React", "TypeScript", "TailWindCSS"],
    timeline: "2 weeks",
    status: "Live",
    languages: ["TypeScript"],
    liveUrl: "https://icampus.netlify.app/applications",
  },
  {
    id: 6,
    name: "JhayScript Programming Language",
    description:
      "A custom interpreted programming language designed for simplicity and ease of use. Heavily inspired by BASIC, Python and JavaScript.",
    image: prj6a,
    technologies: ["Python"],
    timeline: "9 months",
    status: "Live",
    languages: ["Python"],
    liveUrl: "https://sinofpride-999.github.io/jhayscript.dev/",
  },
  {
    id: 7,
    name: "SLINT TECH",
    description:
      "I collaborated with the Lead Senior Software Engineer @SLINTTECH to build this landing page where I worked on both the FrontEnd and BackEnd.",
    image: prj7a,
    technologies: ["React", "TailWindCSS", "TypeScript", "DenoJS"],
    timeline: "9 months",
    status: "Live",
    languages: ["TypeScript"],
    liveUrl: "https://slinttech.org",
  },
];

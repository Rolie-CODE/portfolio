import { motion } from "framer-motion";
import { useParams, useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Calendar,
  Code,
  Users,
  Lightbulb,
  Target,
  Zap,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import prj1a from "@/assets/prj1.1.png";
import prj1b from "@/assets/prj1.2.png";
import prj1c from "@/assets/prj1.3.png";
import prj1d from "@/assets/prj1.4.png";

import luxid from "@/assets/luxid.png";

import prj3a from "@/assets/prj3a.png";
import prj3b from "@/assets/prj3b.png";
import prj3c from "@/assets/prj3c.png";
import prj3d from "@/assets/prj3d.png";

import prj4a from "@/assets/prj4a.png";

import prj5a from "@/assets/prj5a.png";
import prj5b from "@/assets/prj5b.png";
import prj5c from "@/assets/prj5c.png";
import prj5d from "@/assets/prj5d.png";

import prj6a from "@/assets/prj6a.png";
import prj6b from "@/assets/prj6b.png";
import prj6c from "@/assets/prj6c.png";
import prj6d from "@/assets/prj6d.png";

import prj7a from "@/assets/prj7a.png";

const projectsData = {
  "1": {
    id: 1,
    name: "Luxid",
    description:
      "Build high-performant full-stack web applications with the AVE architecture. Modern PHP made beautiful with Nova Component, Rocket ORM, and Juice CLI.",
    detailedDescription: `Luxid was created as a lightweight and simpler micro-version of an MVC framework for PHP, designed to offer a clean, modern, and easy-to-use foundation for building web applications.`,
    images: [luxid],
    technologies: ["PHP"],
    timeline: "11 months",
    status: "Live",
    languages: ["PHP"],
    liveUrl: "https://luxid.dev",
    githubUrl: "https://github.com/LuxidDev",
    teamSize: "2 developers",
    challenges: [
      "Improving DX.",
      "Optimization for performance.",
      "Building the Rocket ORM.",
    ],
    solutions: [
      "Used lightweight React components and optimized assets",
      "Implemented clean, modular CSS for consistent styling",
      "Designed intuitive navigation and feature sections",
    ],
    features: [
      "Nova the reactive frontend component system for Luxid.",
      "Rocket the simple to use ORM built for Luxid.",
      "Juice CLI an interective CLI tool for code generation and managing database migrations.",
    ],
  },
  "2": {
    id: 2,
    name: "PhoeniX Mall",
    description:
      "E-commerce platform for buying and selling products with real-time inventory management.",
    detailedDescription: `PhoeniX Mall is a full-stack e-commerce platform featuring real-time inventory updates, product management, and seamless buyer-seller interactions. It’s designed for scalability and performance, supporting high-traffic user activity and secure transactions.`,
    images: [prj3a, prj3b, prj3c, prj3d],
    technologies: [
      "React",
      "TypeScript",
      "TailWindCSS",
      "Fiber(GO)",
      "Rust(Salvo)",
      "PostgreSQL",
      "Redis",
    ],
    timeline: "4 months",
    status: "Live",
    languages: ["TypeScript", "GoLang", "Rust"],
    liveUrl: "https://phoenix-ecommerce.onrender.com/",
    githubUrl: "https://github.com/samuel-tagoe/phoenix-mall",
    teamSize: "5 developers",
    challenges: [
      "Implementing real-time inventory tracking",
      "Handling concurrency with multiple sellers",
      "Ensuring smooth checkout and payment flow",
    ],
    solutions: [
      "Used Redis for caching inventory data",
      "Implemented Fiber (Go) for high-performance backend",
      "Designed robust Rust services for critical operations",
    ],
    features: [
      "Real-time inventory updates",
      "Product browsing and search",
      "Secure checkout",
      "User accounts and order history",
    ],
  },
  "3": {
    id: 3,
    name: "Dr. Ana International Dental Clinic",
    description:
      "A professional website for Dr. Ana’s clinic featuring a seamless patient booking system and an intuitive admin dashboard for managing appointments and patient messages efficiently.",
    detailedDescription: `This project delivers a polished digital presence for Dr. Ana’s dental clinic, improving patient experience with a simple appointment booking flow and a clean, responsive interface. The admin dashboard allows staff to manage schedules, respond to inquiries, and track patient interactions.`,
    images: [prj1a, prj1b, prj1c, prj1d],
    technologies: ["ReactJS", "TailWindCSS", "Flask", "SQLite"],
    timeline: "2 weeks",
    status: "Live",
    languages: ["TypeScript", "Python"],
    liveUrl: "https://phoenix-ecommerce.onrender.com/",
    githubUrl: "https://github.com/samuel-tagoe/dr-ana-clinic",
    teamSize: "2 developers",
    challenges: [
      "Synchronizing appointment booking with availability",
      "Designing a minimal, patient-friendly UI",
      "Managing secure real-time communication",
    ],
    solutions: [
      "Built custom scheduling component with SQLite integration",
      "Applied TailwindCSS for responsive and clean UI",
      "Integrated Flask backend for secure messaging",
    ],
    features: [
      "Online appointment booking",
      "Responsive mobile-first UI",
      "Admin dashboard",
      "Secure patient messaging",
    ],
  },
  "4": {
    id: 4,
    name: "Portfolio Website",
    description:
      "A personal portfolio website showcasing my projects, skills, and experience.",
    detailedDescription: `This portfolio website highlights projects, skills, and professional experience, designed to be fast, responsive, and visually engaging. It’s intended as both a personal showcase and a platform to demonstrate front-end and back-end skills.`,
    images: [prj4a],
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
    githubUrl: "https://github.com/samuel-tagoe/portfolio",
    teamSize: "1 developer",
    challenges: [
      "Designing a visually appealing layout",
      "Highlighting projects effectively",
      "Optimizing performance for faster load",
    ],
    solutions: [
      "Used modular React components",
      "Implemented TailwindCSS for styling",
      "Optimized images and scripts for speed",
    ],
    features: [
      "Project showcase",
      "Skills and experience sections",
      "Responsive design",
      "Fast navigation and clean UI",
    ],
  },
  "5": {
    id: 5,
    name: "iCAMPUS System",
    description:
      "A comprehensive campus management system for tertiary institutions, colleges and universities.",
    detailedDescription: `iCAMPUS System is a platform for managing student records, course registration, timetables, and administrative tasks. The system streamlines academic processes while improving accessibility and user experience for both students and staff.`,
    images: [prj5a, prj5b, prj5c, prj5d],
    technologies: ["React", "TypeScript", "TailWindCSS"],
    timeline: "2 weeks",
    status: "Live",
    languages: ["TypeScript"],
    liveUrl: "https://icampus.netlify.app/applications",
    githubUrl: "https://github.com/samuel-tagoe/icampus",
    teamSize: "3 developers",
    challenges: [
      "Managing course registrations efficiently",
      "Providing real-time timetable updates",
      "Securing sensitive student data",
    ],
    solutions: [
      "Built dynamic registration forms",
      "Implemented real-time timetable sync",
      "Used TypeScript for type safety and security",
    ],
    features: [
      "Student registration and profiles",
      "Course registration system",
      "Timetable management",
      "Admin dashboard",
    ],
  },
  "6": {
    id: 6,
    name: "JhayScript Programming Language",
    description:
      "A custom interpreted programming language designed for simplicity and ease of use. Heavily inspired by Python and JavaScript.",
    detailedDescription: `JhayScript is an interpreted programming language designed to be simple, readable, and beginner-friendly. It borrows syntax and concepts from Python and JavaScript, making it accessible for developers familiar with either language.`,
    images: [prj6a, prj6b, prj6c, prj6d],
    technologies: ["Python"],
    timeline: "9 months",
    status: "Live",
    languages: ["Python"],
    liveUrl: "https://sinofpride-999.github.io/jhayscript.dev/",
    githubUrl: "https://github.com/samuel-tagoe/jhayscript",
    teamSize: "1 developer",
    challenges: [
      "Designing a simple but functional syntax",
      "Building an interpreter to parse and execute code",
      "Ensuring compatibility with Python-like features",
    ],
    solutions: [
      "Implemented a tokenizer and parser in Python",
      "Built a simple virtual machine to run code",
      "Added error handling and helpful debug messages",
    ],
    features: [
      "Python-inspired syntax",
      "Basic arithmetic and control flow",
      "Variable and function declarations",
      "Lightweight interpreter",
    ],
  },
  "7": {
    id: 7,
    name: "SLINT TECH",
    description:
      "I collaborated with the Lead Senior Software Engineer @SLINTTECH to build this landing page where I worked on both the FrontEnd and BackEnd.",
    detailedDescription: `The SLINT TECH landing page was a collaborative project where I worked alongside the Lead Senior Software Engineer.
    I was responsible for contributions on both the frontend and backend, ensuring smooth integration of UI components,
    serverless APIs, and backend services. The goal was to create a fast, modern, and visually appealing landing page
    that reflects the company’s tech vision.`,
    images: [prj7a], // add more images if you have them
    technologies: [
      "React",
      "TailWindCSS",
      "TypeScript",
      "DenoJS",
      "Supabase",
      "Serverless Functions",
    ],
    timeline: "9 months",
    status: "Live",
    languages: ["JavaScript", "TypeScript"],
    liveUrl: "https://slinttech.org",
    githubUrl: "", // add if you want to link the repo
    teamSize: "2 developers",
    challenges: [
      "Collaborating on both frontend and backend in a small team",
      "Ensuring fast performance and responsive design",
      "Integrating Supabase backend with DenoJS serverless functions",
    ],
    solutions: [
      "Used React + TailwindCSS to quickly build and style reusable UI components",
      "Deployed backend logic as DenoJS serverless functions for scalability",
      "Leveraged Supabase for authentication and backend services",
    ],
    features: [
      "Modern, responsive landing page design",
      "Serverless backend powered by DenoJS and Supabase",
      "Reusable and scalable UI components",
      "Fast load times and optimized performance",
    ],
  },
};

const statusColors = {
  Live: "bg-green-600 text-white",
  Built: "bg-cyan-600 text-white",
  Building: "bg-yellow-600 text-white",
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const galleryTrigger = useRef<HTMLButtonElement>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const project = id ? projectsData[id as keyof typeof projectsData] : null;

  if (!project) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-white mb-4">
          Project Not Found
        </h1>
        <Button onClick={() => navigate("/projects")} variant="outline">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Projects
        </Button>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + project.images.length) % project.images.length,
    );
  };

  const openModal = (index: number) => {
    setCurrentImageIndex(index);
    setIsModalOpen(true);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8 p-4 md:p-6 lg:p-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="space-y-4">
        <Button
          onClick={() => navigate("/projects")}
          variant="outline"
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Projects
        </Button>

        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-2 flex-1">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white">
              {project.name}
            </h1>
            <p className="text-lg md:text-xl text-gray-300">
              {project.description}
            </p>
          </div>
          <Badge
            className={`${statusColors[project.status as keyof typeof statusColors]} self-start sm:self-auto`}
          >
            {project.status}
          </Badge>
        </div>

        {/* Quick Info */}
        <div className="flex flex-wrap gap-4 md:gap-6 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{project.timeline}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span>{project.teamSize}</span>
          </div>
          <div className="flex items-center gap-2">
            <Code className="w-4 h-4" />
            <span>{project.languages.join(", ")}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          {project.liveUrl && (
            <a
              className="primary-link"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              View Live Site
            </a>
          )}
          {project.githubUrl && (
            <a
              className="secondary-link"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-4 h-4 mr-2" />
              View Source Code
            </a>
          )}
        </div>
      </motion.div>

      {/* Image Gallery */}
      <motion.div variants={itemVariants} className="space-y-4">
        <h2 className="text-xl md:text-2xl font-bold text-white">
          Project Gallery
        </h2>

        {/* Main Image */}
        <div className="relative group">
          <button
            ref={galleryTrigger}
            className="block w-full"
            onClick={() => openModal(currentImageIndex)}
            aria-label={`Enlarge ${project.name} screenshot`}
          >
            <img
              src={project.images[currentImageIndex]}
              alt={`${project.name} screenshot ${currentImageIndex + 1}`}
              className="w-full h-48 sm:h-64 md:h-80 lg:h-96 object-cover rounded-xl border border-gray-700"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 rounded-xl flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="secondary-link bg-background">
                  View fullscreen
                </span>
              </div>
            </div>
          </button>
          {/* Navigation Arrows */}
          {project.images.length > 1 && (
            <>
              <Button
                variant="secondary"
                size="icon"
                className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 transition-all duration-300"
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="sr-only">Previous screenshot</span>
              </Button>
              <Button
                variant="secondary"
                size="icon"
                className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 transition-all duration-300"
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
              >
                <ChevronRight className="w-4 h-4" />
                <span className="sr-only">Next screenshot</span>
              </Button>
            </>
          )}
        </div>

        {/* Thumbnail Grid */}
        {project.images.length > 1 && (
          <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-2">
            {project.images.map((image, index) => (
              <button
                key={index}
                className="shrink-0"
                aria-label={`View screenshot ${index + 1}`}
                aria-pressed={index === currentImageIndex}
                onClick={() => setCurrentImageIndex(index)}
              >
                <img
                  src={image}
                  alt={`${project.name} thumbnail ${index + 1}`}
                  className={`w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg border-2 cursor-pointer flex-shrink-0 transition-all duration-200 ${
                    index === currentImageIndex
                      ? "border-cyan-400"
                      : "border-gray-600 hover:border-cyan-400/50"
                  }`}
                />
              </button>
            ))}
          </div>
        )}
      </motion.div>

      {/* Detailed Description */}
      <motion.div variants={itemVariants}>
        <Card className="content-panel">
          <CardHeader>
            <h2 className="text-xl md:text-2xl font-bold text-white">
              About This Project
            </h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-300 leading-relaxed whitespace-pre-line">
              {project.detailedDescription}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Technical Details Grid */}
      <div className="grid md:grid-cols-2 gap-4 md:gap-6">
        {/* Technologies */}
        <motion.div variants={itemVariants}>
          <Card className="content-panel h-full">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-cyan-600/20 rounded-lg">
                  <Code className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-white">
                  Technologies Used
                </h3>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="bg-cyan-600/20 text-cyan-400"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Key Features */}
        <motion.div variants={itemVariants}>
          <Card className="content-panel h-full">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-600/20 rounded-lg">
                  <Zap className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-white">
                  Key Features
                </h3>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {project.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        {/* Challenges */}
        <motion.div variants={itemVariants}>
          <Card className="content-panel h-full">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-600/20 rounded-lg">
                  <Target className="w-5 h-5 text-yellow-400" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-white">
                  Challenges
                </h3>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {project.challenges.map((challenge, index) => (
                  <li key={index} className="text-sm text-gray-300">
                    <strong className="text-white">
                      Challenge {index + 1}:
                    </strong>{" "}
                    {challenge}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        {/* Solutions */}
        <motion.div variants={itemVariants}>
          <Card className="content-panel h-full">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-600/20 rounded-lg">
                  <Lightbulb className="w-5 h-5 text-green-400" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-white">
                  Solutions
                </h3>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {project.solutions.map((solution, index) => (
                  <li key={index} className="text-sm text-gray-300">
                    <strong className="text-white">
                      Solution {index + 1}:
                    </strong>{" "}
                    {solution}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Fullscreen Image Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent
          className="max-w-4xl w-[calc(100%-32px)] p-4 border bg-background"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            galleryTrigger.current?.focus();
          }}
        >
          <DialogTitle>{project.name}</DialogTitle>
          <DialogDescription>
            Project screenshot {currentImageIndex + 1} of{" "}
            {project.images.length}
          </DialogDescription>
          <div className="relative">
            <img
              src={project.images[currentImageIndex]}
              alt={`${project.name} fullscreen`}
              className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
            />
            <Button
              variant="secondary"
              size="icon"
              className="absolute top-2 right-2 bg-gray-800/80 hover:bg-gray-700/80"
              onClick={() => setIsModalOpen(false)}
            >
              <X className="w-4 h-4" />
              <span className="sr-only">Close screenshot</span>
            </Button>

            {project.images.length > 1 && (
              <>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-gray-800/80 hover:bg-gray-700/80"
                  onClick={prevImage}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="sr-only">Previous screenshot</span>
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gray-800/80 hover:bg-gray-700/80"
                  onClick={nextImage}
                >
                  <ChevronRight className="w-4 h-4" />
                  <span className="sr-only">Next screenshot</span>
                </Button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}

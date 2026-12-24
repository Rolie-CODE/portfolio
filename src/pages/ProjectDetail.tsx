import { usePageMeta } from "@/lib/usePageMeta";
import { pages, projectShareImage } from "@/data/pages";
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
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { getProject } from "@/data/projects";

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

  const project = id ? getProject(id) : undefined;

  usePageMeta(
    project
      ? { title: project.name, description: project.description, image: projectShareImage(project.id) }
      : pages.projectNotFound,
  );

  if (!project) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-foreground mb-4">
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
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">
              {project.name}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              {project.description}
            </p>
          </div>
          <Badge className="self-start">Live</Badge>
        </div>

        <div className="flex flex-wrap gap-4 md:gap-6 text-sm text-muted-foreground">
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

      <motion.div variants={itemVariants} className="space-y-4">
        <h2 className="text-xl md:text-2xl font-bold text-foreground">
          Project Gallery
        </h2>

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
              className="w-full h-48 sm:h-64 md:h-80 lg:h-96 object-cover object-top rounded-xl border border-border"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 rounded-xl flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="secondary-link bg-background">
                  View fullscreen
                </span>
              </div>
            </div>
          </button>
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
                      ? "border-accent-text"
                      : "border-border hover:border-primary/60"
                  }`}
                />
              </button>
            ))}
          </div>
        )}
      </motion.div>

      <motion.div variants={itemVariants} className="case-study">
        <section className="case-section">
          <h2>About the project</h2>
          <p className="case-prose">{project.detailedDescription}</p>
        </section>

        <section className="case-section">
          <h2>What it does</h2>
          <ul className="case-features">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>

        <section className="case-section">
          <h2>The hard parts</h2>
          <ul className="case-problems">
            {project.challenges.map((challenge, index) => (
              <li key={challenge}>
                <h3>{challenge}</h3>
                <p>{project.solutions[index]}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="case-section">
          <h2>Built with</h2>
          <p className="case-stack">{project.technologies.join(", ")}</p>
        </section>
      </motion.div>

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
              className="absolute top-2 right-2 bg-background/80 hover:bg-background"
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
                  className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-background/80 hover:bg-background"
                  onClick={prevImage}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="sr-only">Previous screenshot</span>
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-background/80 hover:bg-background"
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

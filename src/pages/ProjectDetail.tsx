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

import passTheAuxRoom from "@/assets/passtheaux-room.png";
import transferWindowDocs from "@/assets/transfer-window-docs.png";
import convexCard from "@/assets/convex-card.png";

const projectsData = {
  "1": {
    id: 1,
    name: "Pass the Aux",
    description:
      "A music sharing platform where users get to experience music from the perspectives of others.",
    detailedDescription: `Pass the Aux pairs you with an anonymous stranger. You each send a song, listen to the other's pick, rate it out of ten, and talk about it in a chat that resets with every match.

Songs play in full through Spotify. When you are done, you can move on to the next stranger and hear something new.`,
    images: [passTheAuxRoom],
    technologies: ["Node.js", "Express", "Socket.IO", "JavaScript", "HTML", "CSS"],
    timeline: "December 2026",
    languages: ["JavaScript", "HTML"],
    liveUrl: "https://songswap-8cg2.onrender.com/",
    githubUrl: "https://github.com/Rolie-CODE/songswap",
    teamSize: "1 developer",
    challenges: [
      "Phones drop the connection when you switch to Spotify to listen.",
      "An anonymous chat open to anyone invites spam and abuse.",
      "A rating means little if it is given before the song has been heard.",
    ],
    solutions: [
      "Keep each match open for two minutes after a disconnect, so you can come back to it.",
      "Limit how fast people can chat and skip, and only accept connections from the site itself.",
      "Unlock the rating after twenty seconds of listening.",
    ],
    features: [
      "Instant pairing with an anonymous stranger.",
      "Ratings from 1 to 10 with quick tags like Fresh find and Banger.",
      "A live chat for each match.",
      "Full songs through Spotify.",
    ],
  },
  "2": {
    id: 2,
    name: "Transfer Window Prediction",
    description:
      "A machine learning and API service designed to estimate football (soccer) player market valuations (€) based on on-pitch performance statistics.",
    detailedDescription: `Transfer Window Prediction estimates what a footballer is worth in euros from what they do on the pitch: goals, assists, minutes played, and yellow and red cards.

A regression model trained on historical appearances and market values does the estimating, and a FastAPI service answers requests for one player or a whole squad at once.`,
    images: [transferWindowDocs],
    technologies: ["Python", "scikit-learn", "pandas", "FastAPI", "Pydantic", "Uvicorn"],
    timeline: "September 2026",
    languages: ["Python", "Jupyter Notebook"],
    liveUrl: "https://transfer-window-prediction.onrender.com/docs",
    githubUrl: "https://github.com/Rolie-CODE/Transfer-Window-Prediction",
    teamSize: "1 developer",
    challenges: [
      "Market values and match appearances are recorded at different times.",
      "A model is only useful if others can reach it.",
      "Bad input should never produce a confident-looking valuation.",
    ],
    solutions: [
      "Join each appearance to the most recent market value before it.",
      "Serve the model through a FastAPI service with interactive documentation.",
      "Validate every request with Pydantic before it reaches the model.",
    ],
    features: [
      "Valuations from five on-pitch statistics.",
      "Single-player and batch predictions.",
      "Model information and health check endpoints.",
      "Interactive API documentation.",
    ],
  },
  "3": {
    id: 3,
    name: "ConVex",
    description:
      "A mobile-first study app that rewards students for focused, verified study sessions with Knowledge Points they can redeem for mobile money.",
    detailedDescription: `ConVex turns studying into something students are rewarded for. Start a session, stay focused, and every verified minute earns Knowledge Points (KP), with bonuses for keeping a streak.

Points can be redeemed for Ghana mobile money. Guided sessions take a PDF or notes and generate a comprehension quiz, and leaderboards let friends compare points and streaks.`,
    images: [convexCard],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "Paystack",
      "Gemini",
    ],
    timeline: "July to September 2026",
    languages: ["Python", "TypeScript"],
    liveUrl: "https://convex-xi-seven.vercel.app/",
    githubUrl: "https://github.com/Con2ave/Convex-",
    teamSize: "1 developer",
    challenges: [
      "Rewards are only fair if the study time behind them is real.",
      "Points that turn into money must never be counted twice.",
      "A quiz should test the material the student actually studied.",
    ],
    solutions: [
      "Track each session with heartbeats and anti-cheat checks, and cap verified minutes per day and week.",
      "Record every point in a ledger and verify payments on the server.",
      "Generate each guided-session quiz from the uploaded material with Gemini.",
    ],
    features: [
      "Verified study sessions with pause, resume, and summaries.",
      "Knowledge Points, streak bonuses, and leaderboards.",
      "Mobile-money redemption and Paystack subscriptions.",
      "Guided sessions with AI-generated quizzes, and Google sign-in.",
    ],
  },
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

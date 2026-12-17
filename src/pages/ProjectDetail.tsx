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

import osxlandDesktop from "@/assets/osxland-desktop.webp";
import osxlandNotch from "@/assets/osxland-notch.webp";
import osxlandTiling from "@/assets/osxland-tiling.webp";
import osxlandConfig from "@/assets/osxland-config.webp";
import ryokaiRack from "@/assets/ryokai-rack.webp";
import ryokaiCloseup from "@/assets/ryokai-closeup.webp";
import ryokaiDetails from "@/assets/ryokai-details.webp";
import ryokaiOrders from "@/assets/ryokai-orders.webp";
import ryokaiStock from "@/assets/ryokai-stock.webp";
import luxidHome from "@/assets/luxid-home.webp";
import luxidTodo from "@/assets/luxid-todo.webp";
import luxidRouting from "@/assets/luxid-routing.webp";
import luxidModels from "@/assets/luxid-models.webp";
import marathonHome from "@/assets/marathon-home.webp";
import marathonRoutes from "@/assets/marathon-routes.webp";
import marathonWorkflow from "@/assets/marathon-workflow.webp";

const projectsData = {
  "1": {
    id: 1,
    name: "OsXLand",
    description:
      "A desktop environment for macOS, set up in code. It tiles your windows, gives you ten workspaces, and puts the notch to work.",
    detailedDescription: `OsXLand brings the ideas of Hyprland to the Mac. Windows arrange themselves as you open them, every workspace is one key away, and the notch shows what is playing, your day, timers, and new screenshots.

There is no settings window. You describe your desktop in a short Xenith program, save it, and OsXLand reloads it. It is free and open source, and System Integrity Protection stays on.`,
    images: [osxlandDesktop, osxlandNotch, osxlandTiling, osxlandConfig],
    technologies: ["Swift", "SwiftUI", "AppKit", "Accessibility API", "Xenith"],
    timeline: "Since December 2026",
    status: "Building",
    languages: ["Swift", "Xenith"],
    liveUrl: "https://osxland-web.vercel.app",
    githubUrl: "https://github.com/jhayonline/OsXLand",
    teamSize: "1 developer",
    challenges: [
      "macOS has no public way to move windows between its own Spaces.",
      "Apps set their own minimum sizes, so a window can refuse the space it is given.",
      "A typo in a config file should never leave you without a working desktop.",
    ],
    solutions: [
      "Gave OsXLand its own workspaces, which move windows out of view until you switch back.",
      "Read each window back after a layout, remember the sizes it refuses, and plan around them.",
      "Check the whole program before applying it, show the line and column in the notch, and keep the last good config.",
    ],
    features: [
      "Dwindle tiling, where each new window splits the one you are on.",
      "Ten workspaces, scratchpads, and support for several monitors.",
      "A notch with a media player, calendar, timers, screenshots, and a file tray.",
      "A typed config that reloads when you save it.",
    ],
  },
  "2": {
    id: 2,
    name: "Ryokai Studios",
    description:
      "A clothing store you browse like a real rack. Slide the clothes along the rail, turn them round, and look at the stitching before you buy.",
    detailedDescription: `Ryokai Studios is a concept store for a clothing brand. The clothes hang on a steel rail, swing when you touch them, and turn to face you. Open one and it fills the screen, where you can drag it round or go in close on the details.

Behind the shop there is an admin for orders, products, and stock. It is a working demo: the clothes and orders are samples, no payment is taken, and everything you change stays in your own browser.`,
    images: [
      ryokaiRack,
      ryokaiCloseup,
      ryokaiDetails,
      ryokaiOrders,
      ryokaiStock,
    ],
    technologies: ["Next.js", "React", "TypeScript", "WebGL", "Tailwind CSS", "Motion"],
    timeline: "December 2026",
    status: "Live",
    languages: ["TypeScript", "GLSL"],
    liveUrl: "https://clothing-brand-zeta-five.vercel.app",
    githubUrl: "",
    teamSize: "1 developer",
    challenges: [
      "Flat photos of clothes look stiff the moment you try to move them.",
      "A close-up should be quick to open, but also have a link you can share.",
      "The shop and the admin have to agree on prices, stock, and orders without a server.",
    ],
    solutions: [
      "Drew the photos on a WebGL cloth mesh with its own swing and turn physics, and kept plain images for browsers without it.",
      "Gave every garment its own address, so opening one, going back, refreshing, and sharing all work.",
      "Put both on one store in the browser, so an order takes its pieces out of stock and shows up in the admin straight away.",
    ],
    features: [
      "A rack you can swipe, with clothes that sway and turn.",
      "A page for every item, with zoomed details and measurements by size.",
      "Cart, favourites, checkout, and customer accounts.",
      "An admin for packing orders, editing products, and counting stock.",
    ],
  },
  "3": {
    id: 3,
    name: "Luxid",
    description:
      "A backend framework for building JSON APIs in Lua. Write the controller, define the model, and the routing, sign-in, and tests are already connected.",
    detailedDescription: `Luxid is a backend framework written in Lua, running on LuaJIT and OpenResty. Each controller owns its routes, so you can follow a request from the URL to the model and back to the JSON response.

Migrations, validation, permissions, caching, email, background jobs, and file storage come with it. The site teaches it from the first request, with a beginner Todo API and an advanced Ecommerce API to build. Luxid is an early preview and still in active development.`,
    images: [luxidHome, luxidTodo, luxidRouting, luxidModels],
    technologies: [
      "Lua",
      "LuaJIT",
      "OpenResty",
      "SQLite",
      "PostgreSQL",
      "MySQL",
      "React",
      "TypeScript",
    ],
    timeline: "Since December 2026",
    status: "Building",
    languages: ["Lua", "Shell"],
    liveUrl: "https://luxid.dev",
    githubUrl: "https://github.com/jhayonline/luxid",
    teamSize: "1 developer",
    challenges: [
      "The same app has to run inside a web server and from the command line, where different database drivers are available.",
      "Upgrading the framework should not touch the code you wrote.",
      "An error should help you while you build, but give nothing away in production.",
    ],
    solutions: [
      "Put one database layer in front of SQLite, PostgreSQL, and MySQL, and let it pick the right driver for where it is running.",
      "Kept each framework release in its own folder inside the app, so an upgrade switches a single link.",
      "Explain the error and the next step in development, and hide the internals in production.",
    ],
    features: [
      "Controllers that hold their own routes, and typed Active Record models.",
      "Sign-in, permissions, and request validation.",
      "Caching, email, file storage, and scheduled background jobs.",
      "A command line tool that creates apps, generates code, and runs migrations and tests.",
    ],
  },
  "4": {
    id: 4,
    name: "Marathon Plus",
    description:
      "The website for a technology and media company in Accra. It sorts what they do into four clear routes, and lets you watch how each one works.",
    detailedDescription: `Marathon Plus builds software and AI systems for businesses, makes campaigns for brands, and is developing original films and animation. The site gives each of those its own page: Services, Marketing, Products, and Media.

The moving parts are there to explain something. As you scroll through Services, a company handbook turns into a voice lesson, a knowledge check, and a practice conversation inside SimbaLM, the company's own training product. The people and figures on screen are samples.`,
    images: [marathonHome, marathonRoutes, marathonWorkflow],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Canvas"],
    timeline: "December 2026",
    status: "Live",
    languages: ["TypeScript"],
    liveUrl: "https://themarathonplus-com.vercel.app",
    githubUrl: "",
    teamSize: "1 developer",
    challenges: [
      "One company offers four very different things, and a visitor has to tell them apart quickly.",
      "The hero globe is made of thousands of beads that all move on their own.",
      "Long scroll animations can shut out people who prefer less motion.",
    ],
    solutions: [
      "Gave each route a card that shows what it makes: a system map, an edit timeline, a product list, and a film slate.",
      "Drew the beads on a 2D canvas from pre-rendered spheres, and ran all the motion from one shared animation loop.",
      "Followed the system's reduced motion setting, and put a motion switch in the header.",
    ],
    features: [
      "A globe of beads that move aside as your pointer crosses it.",
      "A step-by-step scene that plays out as you scroll.",
      "A sample app you can try in different brand colours.",
      "Separate pages for services, marketing, products, and media.",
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
              className="w-full h-48 sm:h-64 md:h-80 lg:h-96 object-cover object-top rounded-xl border border-gray-700"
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

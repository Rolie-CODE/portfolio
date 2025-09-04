import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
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
  Clock,
  MapPin
} from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';


import prj1a from "@/assets/prj1.1.png";
import prj1b from "@/assets/prj1.2.png";
import prj1c from "@/assets/prj1.3.png";
import prj1d from "@/assets/prj1.4.png";
import prj2a from "@/assets/prj2a.png";
import prj2b from "@/assets/prj2b.png";
import prj2c from "@/assets/prj2c.png";
import prj2d from "@/assets/prj2d.png";

// Extended project data with detailed information
const projectsData = {
  '1': {
    id: 1,
    name: 'AlgoriX Platform',
    description: 'A comprehensive algorithmic trading platform with real-time data analysis and automated trading strategies.',
    detailedDescription: `AlgoriX is a cutting-edge algorithmic trading platform designed to democratize access to sophisticated trading strategies. Built from the ground up with scalability and performance in mind, it serves both retail and institutional traders with professional-grade tools.

The platform features real-time market data processing, advanced charting capabilities, strategy backtesting, and automated execution systems. Our proprietary algorithms analyze market patterns and execute trades based on predefined criteria, helping users maximize their trading potential while minimizing risk.`,
    images: [
      prj2a,
      prj2b,
      prj2c,
      prj2d
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
    timeline: '6 months',
    status: 'Live',
    languages: ['TypeScript', 'Python'],
    liveUrl: 'https://algorix-platform.demo.com',
    githubUrl: 'https://github.com/samuel-tagoe/algorix',
    teamSize: '6 developers',
    challenges: [
      'Real-time data processing with sub-millisecond latency requirements',
      'Handling high-frequency trading algorithms with precision',
      'Implementing robust security measures for financial data',
      'Scaling infrastructure to handle thousands of concurrent users'
    ],
    solutions: [
      'Implemented event-driven architecture with Node.js streams',
      'Used Redis for high-speed caching and WebSocket for real-time updates',
      'Applied comprehensive encryption and multi-factor authentication',
      'Deployed on AWS with auto-scaling groups and load balancers'
    ],
    features: [
      'Real-time market data streaming',
      'Advanced charting and technical analysis',
      'Strategy backtesting engine',
      'Automated trade execution',
      'Risk management tools',
      'Portfolio analytics dashboard'
    ]
  },
  '2': {
    id: 2,
    name: 'SLINT-Tech Portal',
    description: 'Non-profit organization management system with volunteer tracking and project coordination features.',
    detailedDescription: `SLINT-Tech Portal is a comprehensive management system designed specifically for non-profit organizations. It streamlines volunteer coordination, project management, and donor tracking in a single, intuitive platform.

The system features automated volunteer matching based on skills and availability, real-time project progress tracking, and integrated communication tools that keep all stakeholders connected and informed.`,
    images: [
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&h=500&fit=crop'
    ],
    technologies: ['React', 'Firebase', 'Material-UI', 'Node.js'],
    timeline: '4 months',
    status: 'Built',
    languages: ['JavaScript', 'TypeScript'],
    githubUrl: 'https://github.com/samuel-tagoe/slint-tech-portal',
    teamSize: '3 developers',
    challenges: [
      'Creating an intuitive UI for non-technical users',
      'Managing real-time updates across multiple user roles',
      'Ensuring data security for sensitive volunteer information'
    ],
    solutions: [
      'Designed user-centric interface with extensive user testing',
      'Implemented Firebase real-time database for instant updates',
      'Built role-based access control with comprehensive permissions'
    ],
    features: [
      'Volunteer management dashboard',
      'Project tracking and coordination',
      'Real-time messaging system',
      'Donation tracking and reporting',
      'Automated email notifications',
      'Mobile-responsive design'
    ]
  },
  '3': {
    id: 3,
    name: 'Dr. Ana International Dental Clinic',
    description: 'A professional website for Dr. Ana’s clinic featuring a seamless patient booking system and an intuitive admin dashboard for managing appointments and patient messages efficiently.',
    detailedDescription: `This project delivers a polished digital presence for Dr. Ana’s dental clinic. The platform focuses on improving patient experience by providing a simple appointment booking flow and a clean, mobile-first interface.

  The admin dashboard empowers clinic staff to manage schedules, respond to inquiries, and track patient interactions in real-time. The lightweight tech stack ensures quick load times and smooth usability across all devices.`,
    images: [
      prj1a,
      prj1b,
      prj1c,
      prj1d
    ],
    technologies: ['ReactJS', 'Flask', 'SQLite', 'TailwindCSS'],
    timeline: '2 weeks',
    status: 'Live',
    languages: ['TypeScript', 'Python'],
    githubUrl: 'https://github.com/samuel-tagoe/basketball-manager',
    teamSize: '2 developers',
    challenges: [
      'Implementing a booking system that syncs with clinic availability',
      'Designing a minimal UI suitable for both patients and staff',
      'Managing real-time communication between patients and admins'
    ],
    solutions: [
      'Built a custom scheduling component integrated with SQLite',
      'Used TailwindCSS to deliver a clean and responsive interface',
      'Integrated Flask backend for secure form handling and messaging'
    ],
    features: [
      'Online appointment booking',
      'Responsive, mobile-first UI',
      'Admin dashboard for managing appointments',
      'Secure patient messaging system'
    ]
  },

  '4': {
    id: 4,
    name: 'AI Study Assistant',
    description: 'Machine learning powered study companion that helps students organize notes and generate quizzes.',
    detailedDescription: `AI Study Assistant is designed to boost learning productivity by combining machine learning with study workflows. The app allows students to upload notes or documents, which are then processed into summaries, flashcards, and quizzes.

  Natural language models help generate relevant questions and explanations, while the FastAPI backend ensures low-latency data handling. This tool provides a personalized learning experience for students preparing for exams.`,
    images: [
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=500&fit=crop'
    ],
    technologies: ['Python', 'TensorFlow', 'FastAPI', 'React', 'Redis'],
    timeline: '5 months',
    status: 'Built',
    languages: ['Python', 'TypeScript'],
    githubUrl: 'https://github.com/samuel-tagoe/ai-study-assistant',
    teamSize: '3 developers',
    challenges: [
      'Processing unstructured text into meaningful study material',
      'Ensuring quiz generation maintains accuracy and relevance',
      'Managing performance with large student datasets'
    ],
    solutions: [
      'Leveraged NLP models to summarize notes and extract key points',
      'Used TensorFlow to generate structured quiz questions',
      'Cached results in Redis for faster repeated queries'
    ],
    features: [
      'Automatic note summarization',
      'Flashcard and quiz generation',
      'Personalized study recommendations',
      'Clean UI for managing subjects and topics'
    ]
  },

  '5': {
    id: 5,
    name: 'Ghana Tech Events',
    description: 'Event discovery platform for tech meetups, conferences, and workshops across Ghana.',
    detailedDescription: `Ghana Tech Events connects developers, entrepreneurs, and tech enthusiasts by centralizing upcoming events in the local ecosystem.

  Users can filter events by city, category, or date, and organizers can list their events through a streamlined submission process. The platform is optimized for performance and mobile-first access, ensuring wide accessibility.`,
    images: [
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=800&h=500&fit=crop'
    ],
    technologies: ['Next.js', 'Prisma', 'PostgreSQL', 'TailwindCSS'],
    timeline: '2 months',
    status: 'Building',
    languages: ['TypeScript'],
    liveUrl: 'https://ghana-tech-events.demo.com',
    githubUrl: 'https://github.com/samuel-tagoe/ghana-tech-events',
    teamSize: '2 developers',
    challenges: [
      'Aggregating event data from multiple sources',
      'Creating user-friendly filtering for large datasets',
      'Designing a submission flow that minimizes spam'
    ],
    solutions: [
      'Implemented Prisma for efficient data queries',
      'Built dynamic filtering with Next.js SSR for performance',
      'Added admin moderation for new event submissions'
    ],
    features: [
      'Event search and filtering',
      'Organizer submission portal',
      'Responsive, mobile-first design',
      'Bookmark and reminder functionality (in progress)'
    ]
  },

  '6': {
    id: 6,
    name: 'Speedy',
    description: 'Cross-platform desktop application for blazingly fast file/folder/application finder.',
    detailedDescription: `Speedy is a lightweight desktop app designed for power users who need rapid access to files, folders, and applications. Built with Tauri and Rust, it provides near-instant search results while maintaining minimal resource usage.

  The interface is sleek and unobtrusive, designed to integrate seamlessly into daily workflows.`,
    images: [
      'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1581091012184-5c4c8a0f4f5c?w=800&h=500&fit=crop'
    ],
    technologies: ['Tauri', 'Rust', 'SQLite', 'TailwindCSS', 'Framer Motion'],
    timeline: '4 months',
    status: 'Built',
    languages: ['Rust', 'TypeScript'],
    githubUrl: 'https://github.com/samuel-tagoe/system-monitor',
    teamSize: '1 developer',
    challenges: [
      'Optimizing file search performance across OS platforms',
      'Ensuring low memory usage despite indexing large directories',
      'Creating a smooth, responsive UI for desktop users'
    ],
    solutions: [
      'Used Rust for high-performance file system operations',
      'Implemented SQLite for lightweight indexing',
      'Applied Framer Motion for polished UI animations'
    ],
    features: [
      'Instant file and folder search',
      'Cross-platform compatibility (Windows, macOS, Linux)',
      'Minimal system resource usage',
      'Keyboard-first navigation'
    ]
  }

};

const statusColors = {
  'Live': 'bg-green-600 text-white',
  'Built': 'bg-cyan-600 text-white',
  'Building': 'bg-yellow-600 text-white'
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const project = id ? projectsData[id as keyof typeof projectsData] : null;

  if (!project) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-white mb-4">Project Not Found</h1>
        <Button onClick={() => navigate('/projects')} variant="outline">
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
    setCurrentImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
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
          onClick={() => navigate('/projects')}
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
          <Badge className={`${statusColors[project.status as keyof typeof statusColors]} self-start sm:self-auto`}>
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
            <span>{project.languages.join(', ')}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          {project.liveUrl && (
            <Button asChild className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                View Live Site
              </a>
            </Button>
          )}
          <Button variant="outline" asChild>
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4 mr-2" />
              View Source Code
            </a>
          </Button>
        </div>
      </motion.div>

      {/* Image Gallery */}
      <motion.div variants={itemVariants} className="space-y-4">
        <h2 className="text-xl md:text-2xl font-bold text-white">Project Gallery</h2>

        {/* Main Image */}
        <div className="relative group cursor-pointer" onClick={() => openModal(currentImageIndex)}>
          <img
            src={project.images[currentImageIndex]}
            alt={`${project.name} screenshot ${currentImageIndex + 1}`}
            className="w-full h-48 sm:h-64 md:h-80 lg:h-96 object-cover rounded-xl border border-gray-700"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 rounded-xl flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transition-all duration-300">
              <Button variant="secondary" size="sm">
                View Fullscreen
              </Button>
            </div>
          </div>

          {/* Navigation Arrows */}
          {project.images.length > 1 && (
            <>
              <Button
                variant="secondary"
                size="icon"
                className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300"
                onClick={(e) => { e.stopPropagation(); prevImage(); }}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300"
                onClick={(e) => { e.stopPropagation(); nextImage(); }}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </>
          )}
        </div>

        {/* Thumbnail Grid */}
        {project.images.length > 1 && (
          <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-2">
            {project.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${project.name} thumbnail ${index + 1}`}
                className={`w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg border-2 cursor-pointer flex-shrink-0 transition-all duration-200 ${
                  index === currentImageIndex ? 'border-cyan-400' : 'border-gray-600 hover:border-cyan-400/50'
                }`}
                onClick={() => setCurrentImageIndex(index)}
              />
            ))}
          </div>
        )}
      </motion.div>

      {/* Detailed Description */}
      <motion.div variants={itemVariants}>
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <h2 className="text-xl md:text-2xl font-bold text-white">About This Project</h2>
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
          <Card className="bg-gray-800 border-gray-700 h-full">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-cyan-600/20 rounded-lg">
                  <Code className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-white">Technologies Used</h3>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map(tech => (
                  <Badge key={tech} variant="secondary" className="bg-cyan-600/20 text-cyan-400">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Key Features */}
        <motion.div variants={itemVariants}>
          <Card className="bg-gray-800 border-gray-700 h-full">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-600/20 rounded-lg">
                  <Zap className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-white">Key Features</h3>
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
          <Card className="bg-gray-800 border-gray-700 h-full">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-600/20 rounded-lg">
                  <Target className="w-5 h-5 text-yellow-400" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-white">Challenges</h3>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {project.challenges.map((challenge, index) => (
                  <li key={index} className="text-sm text-gray-300">
                    <strong className="text-white">Challenge {index + 1}:</strong> {challenge}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        {/* Solutions */}
        <motion.div variants={itemVariants}>
          <Card className="bg-gray-800 border-gray-700 h-full">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-600/20 rounded-lg">
                  <Lightbulb className="w-5 h-5 text-green-400" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-white">Solutions</h3>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {project.solutions.map((solution, index) => (
                  <li key={index} className="text-sm text-gray-300">
                    <strong className="text-white">Solution {index + 1}:</strong> {solution}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Fullscreen Image Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl p-0 border-0 bg-transparent">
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
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gray-800/80 hover:bg-gray-700/80"
                  onClick={nextImage}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}

// src/pages/Projects.tsx
import { motion } from 'framer-motion';
import { NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import {
  User,
  FileText,
  FolderOpen,
  PenTool,
  MessageSquare,
  ExternalLink,
  Github,
  Clock,
  Code,
  Eye,
  Filter,
  Search
} from 'lucide-react';
import prj1a from "@/assets/prj1.1.png";
import prj2a from "@/assets/prj2a.png";


const navigationItems = [
  { name: 'About', path: '/', icon: User },
  { name: 'Resume', path: '/resume', icon: FileText },
  { name: 'Projects', path: '/projects', icon: FolderOpen },
  { name: 'Blog', path: '/blog', icon: PenTool },
  { name: 'Wall', path: '/wall', icon: MessageSquare }
];

const projects = [
  {
    id: 1,
    name: 'AlgoriX Landing Page',
    description: 'A sleek, high-performance landing page for AlgoriX, designed to showcase the platform’s algorithmic trading features with real-time analytics, strategy automation, and investor-focused messaging.',
    image: prj2a,
    technologies: ['React', 'Node.js', 'Python', 'PostgreSQL', 'Docker'],
    timeline: '6 months',
    status: 'Live',
    languages: ['JavaScript', 'HTML/CSS'],
    liveUrl: 'https://algorix-platform.demo.com',
    githubUrl: 'https://github.com/samuel-tagoe/algorix'
  },
  {
    id: 2,
    name: 'SLINT-Tech Portal',
    description: 'Non-profit organization management system with volunteer tracking and project coordination features.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop',
    technologies: ['React', 'Firebase', 'Material-UI', 'Node.js'],
    timeline: '4 months',
    status: 'Live',
    languages: ['JavaScript', 'TypeScript'],
    githubUrl: 'https://github.com/samuel-tagoe/slint-tech-portal'
  },
  {
    id: 3,
    name: 'Dr. Ana International Dental Clinic',
    description: 'A professional website for Dr. Ana’s clinic featuring a seamless patient booking system and an intuitive admin dashboard for managing appointments and patient messages efficiently.',
    image: prj1a,
    technologies: ['ReactJS', 'Flask', 'SQLite', 'TailWindCSS'],
    timeline: '2 weeks',
    status: 'Live',
    languages: ['TypeScript', 'Python'],
    githubUrl: 'https://github.com/samuel-tagoe/basketball-manager'
  },
  {
    id: 4,
    name: 'AI Study Assistant',
    description: 'Machine learning powered study companion that helps students organize notes and generate quizzes.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop',
    technologies: ['Python', 'TensorFlow', 'FastAPI', 'React', 'Redis'],
    timeline: '5 months',
    status: 'Built',
    languages: ['Python', 'TypeScript'],
    githubUrl: 'https://github.com/samuel-tagoe/ai-study-assistant'
  },
  {
    id: 5,
    name: 'Ghana Tech Events',
    description: 'Event discovery platform for tech meetups, conferences, and workshops across Ghana.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=250&fit=crop',
    technologies: ['Next.js', 'Prisma', 'PostgreSQL', 'Tailwind CSS'],
    timeline: '2 months',
    status: 'Building',
    languages: ['TypeScript'],
    liveUrl: 'https://ghana-tech-events.demo.com',
    githubUrl: 'https://github.com/samuel-tagoe/ghana-tech-events'
  },
  {
    id: 6,
    name: 'Speedy',
    description: 'Cross-platform desktop application for blazingly fast file/folder/application finder.',
    image: 'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=400&h=250&fit=crop',
    technologies: ['Tauri', 'Rust', 'SQlite', 'TailWindCSS', 'Framer-Motion'],
    timeline: '4 months',
    status: 'Built',
    languages: ['Rust', 'TypeScript'],
    githubUrl: 'https://github.com/samuel-tagoe/system-monitor'
  }
];

const statusColors = {
  'Live': 'bg-green-600 text-white',
  'Built': 'bg-cyan-600 text-white',
  'Building': 'bg-yellow-600 text-white'
};

export default function Projects() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const navigate = useNavigate();

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === 'all' || project.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleViewMore = (projectId: number) => {
    navigate(`/projects/${projectId}`);
  };

  return (
    <div className="min-h-screen bg-gray-800 text-white">

      {/* Main Content */}
      <div className="px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {/* Header */}
          <div>
            <h1 className="text-4xl font-bold text-white mb-6">My Projects</h1>
            <div className="w-16 h-1 bg-cyan-400 mb-6"></div>
            <p className="text-gray-300 leading-relaxed text-lg mb-8">
              A collection of software solutions I've built, from web applications to desktop tools and mobile apps.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search projects, technologies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-10 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
            </div>
            <div className="w-full sm:w-48">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              >
                <option value="all">All Projects</option>
                <option value="Live">Live</option>
                <option value="Built">Built</option>
                <option value="Building">Building</option>
              </select>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <div className="bg-gray-700 rounded-xl overflow-hidden hover:bg-gray-650 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 h-full">
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-48 object-cover transition-smooth group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-3 right-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[project.status as keyof typeof statusColors]}`}>
                        {project.status}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3 flex gap-2">
                      {project.languages.map(lang => (
                        <span key={lang} className="px-2 py-1 bg-black/50 text-white border border-white/20 rounded text-xs">
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <h3 className="text-xl font-semibold text-white group-hover:text-cyan-400 transition-smooth">
                      {project.name}
                    </h3>
                    <p className="text-sm text-gray-300 line-clamp-2">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 3).map(tech => (
                        <span key={tech} className="px-2 py-1 bg-gray-600 text-gray-200 rounded text-xs">
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-1 bg-gray-600 text-gray-200 rounded text-xs">
                          +{project.technologies.length - 3} more
                        </span>
                      )}
                    </div>

                    {/* Timeline */}
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Clock className="w-4 h-4" />
                      <span>{project.timeline}</span>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => handleViewMore(project.id)}
                        className="flex-1 bg-cyan-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-cyan-700 transition-colors flex items-center justify-center gap-2"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </button>

                      <div className="flex gap-1">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-600 transition-colors"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-600 transition-colors"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* No Results */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <Code className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">No projects found</h3>
              <p className="text-gray-400">Try adjusting your search terms or filters.</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  FileText,
  FolderOpen,
  PenTool,
  MessageSquare,
  Menu,
  X,
  MapPin,
  Mail,
  Phone,
  Github,
  Linkedin,
  MessageCircle,
  Instagram,
  Monitor,
  Server,
  Terminal
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import profileImg from "@/assets/me.jpg";
import { useMediaGallery, mediaItems } from '@/hooks/useMediaGallery';
import { MediaGallery } from '@/components/MediaGallery';

const navigationItems = [
  {
    name: 'About',
    path: '/',
    icon: User
  },
  {
    name: 'Resume',
    path: '/resume',
    icon: FileText
  },
  {
    name: 'Projects',
    path: '/projects',
    icon: FolderOpen
  },
  {
    name: 'Blog',
    path: '/blog',
    icon: PenTool
  },
  {
    name: 'Wall',
    path: '/wall',
    icon: MessageSquare
  }
];

const socialLinks = [
  {
    name: 'GitHub',
    icon: Github,
    url: 'https://github.com/SinofPride-999',
    color: 'hover:text-white hover:bg-gray-700'
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    url: 'https://www.linkedin.com/authwall?trkInfo=AQHurHjDLMBR0wAAAZkWotBoMVyKuKL7MdlhJWSGOnDb3mua5HmaCtAaLDNk-sGLw1blwMnpMacNF48IIypT-zVG9IJ-GO97gMFr9YGgKTUKxA0bAMW7_0lTYshnA2qijK155ao=&original_referer=https://samueltagoe.netlify.app/&sessionRedirect=https%3A%2F%2Fwww.linkedin.com%2Fin%2Fsamuel-tagoe-9116472b4%2F',
    color: 'hover:text-blue-400 hover:bg-blue-900/20'
  },
  {
    name: 'WhatsApp',
    icon: MessageCircle,
    url: 'https://wa.me/233540237212',
    color: 'hover:text-green-400 hover:bg-green-900/20'
  },
  {
    name: 'Instagram',
    icon: Instagram,
    url: 'https://www.instagram.com/jhay_the.programmer/',
    color: 'hover:text-pink-400 hover:bg-pink-900/20'
  }
];

const contactInfo = [
  {
    icon: Mail,
    label: 'EMAIL',
    value: 'jhaycodes999@email.com',
    href: 'mailto:jhaycodes999@email.com'
  },
  {
    icon: Phone,
    label: 'PHONE',
    value: '+233 54 023 7212',
    href: 'tel:+233540237212'
  },
  {
    icon: MapPin,
    label: 'LOCATION',
    value: 'Accra, Ghana'
  }
];

const skills = [
  { name: 'Frontend', icon: Monitor, level: 90 },
  { name: 'Backend', icon: Server, level: 85 },
  { name: 'Systems Programming', icon: Terminal, level: 75 }
];

export function PortfolioNavbar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const gallery = useMediaGallery();
  const sidebarRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Close sidebar when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
        setIsSidebarOpen(false);
      }
    };

    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsSidebarOpen(false);
      }
    };

    if (isSidebarOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscapeKey);
      document.body.style.overflow = 'hidden'; // Prevent scrolling when sidebar is open
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
      document.body.style.overflow = 'auto'; // Re-enable scrolling
    };
  }, [isSidebarOpen]);

  // Focus close button when sidebar opens for accessibility
  useEffect(() => {
    if (isSidebarOpen && closeButtonRef.current) {
      closeButtonRef.current.focus();
    }
  }, [isSidebarOpen]);

  const handleCloseSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <>
      <nav className="bg-gray-900 border-b border-gray-700 sticky top-0 z-40">
        <div className="px-4 py-4 flex items-center justify-between">
          {/* Left side with menu button and profile */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 rounded-lg hover:bg-gray-800 text-white transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-2 cursor-pointer group" onClick={() => gallery.openModal()}>
              <div className="relative">
                <img
                  src={profileImg}
                  alt="Samuel Tagoe"
                  className="w-10 h-10 rounded-lg object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-cyan-400/0 rounded-lg group-hover:bg-cyan-400/20 transition-colors duration-300" />
              </div>
              <div>
                <span className="font-bold text-lg text-white group-hover:text-cyan-400 transition-colors duration-300 block">
                  Samuel Tagoe
                </span>
                <span className="text-sm text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300">
                  Software Engineer
                </span>
              </div>
            </div>
          </div>

          {/* Right side with Get in Touch button */}
          <div className="hidden md:block">
            <a
              href="mailto:samuel.tagoe@email.com"
              className="px-4 py-2 bg-cyan-600 text-white rounded-lg text-sm font-medium hover:bg-cyan-700 transition-colors"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Slide-in */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 md:hidden"
              onClick={handleCloseSidebar}
            />

            <motion.div
              ref={sidebarRef}
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 h-full w-full max-w-sm bg-gradient-to-b from-gray-900 to-black border-r border-gray-700/30 z-50 shadow-2xl md:hidden overflow-y-auto"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
            >
              {/* Close button */}
              <button
                ref={closeButtonRef}
                onClick={handleCloseSidebar}
                className="absolute top-4 right-4 p-2 rounded-lg bg-gray-800/70 text-white hover:bg-gray-700 transition-colors z-[9999] focus:outline-none focus:ring-2 focus:ring-cyan-400"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Sidebar Content - Same as PortfolioSidebar */}
              <div className="h-full flex flex-col p-6 text-white relative">
                {/* Animated background elements */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                  <div className="absolute top-10 left-10 w-32 h-32 bg-cyan-500 rounded-full blur-3xl animate-pulse"></div>
                  <div className="absolute bottom-10 right-10 w-24 h-24 bg-blue-500 rounded-full blur-2xl animate-pulse delay-1000"></div>
                </div>

                {/* Profile Section with clickable image */}
                <div className="flex flex-col items-center text-center mb-8 relative z-10">
                  <div
                    className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 mb-4 flex items-center justify-center overflow-hidden border-2 border-cyan-400/30 shadow-lg shadow-cyan-500/10 cursor-pointer group relative"
                    onClick={() => {
                      gallery.openModal();
                      handleCloseSidebar();
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        gallery.openModal();
                        handleCloseSidebar();
                      }
                    }}
                  >
                    <img
                      src={profileImg}
                      alt="Samuel Tagoe"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    {/* Click me indicator */}
                    <div className="absolute inset-0 bg-cyan-400/0 flex items-center justify-center rounded-full transition-all duration-300 group-hover:bg-cyan-400/20">
                      <span className="text-xs font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 px-2 py-1 rounded-full">
                        Click me!
                      </span>
                    </div>
                  </div>

                  <h1 className="text-xl font-bold text-white mb-1 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    Samuel Tagoe
                  </h1>
                  <p className="text-sm text-gray-300 mb-2">
                    Software Engineer
                  </p>
                  <div className="w-12 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto my-2 rounded-full"></div>
                </div>

                {/* Skills Progress */}
                <div className="mb-6 relative z-10">
                  <h3 className="text-xs text-gray-400 uppercase tracking-wide mb-3 pl-2">SKILLS</h3>
                  <div className="space-y-3">
                    {skills.map((skill) => (
                      <div key={skill.name} className="flex items-center gap-3">
                        <div className="p-2 bg-cyan-900/30 rounded-lg flex-shrink-0">
                          <skill.icon className="w-4 h-4 text-cyan-400" />
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs text-gray-300">{skill.name}</span>
                            <span className="text-xs text-cyan-400">{skill.level}%</span>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-1.5">
                            <div
                              className="bg-gradient-to-r from-cyan-500 to-blue-500 h-1.5 rounded-full transition-all duration-1000 ease-out"
                              style={{ width: `${skill.level}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-4 mb-6 relative z-10">
                  <h3 className="text-xs text-gray-400 uppercase tracking-wide mb-3 pl-2">CONTACT</h3>
                  {contactInfo.map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <div className="p-2 bg-cyan-900/30 rounded-lg flex-shrink-0">
                        <item.icon className="w-4 h-4 text-cyan-400" />
                      </div>

                      <div className="flex-1">
                        <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-sm text-gray-200 hover:text-white transition-colors break-all"
                            onClick={handleCloseSidebar}
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm text-gray-200">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Social Links */}
                <div className="mt-6 relative z-10">
                  <h3 className="text-xs text-gray-400 uppercase tracking-wide mb-3 pl-2">CONNECT</h3>
                  <div className="flex gap-2 justify-center">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-3 rounded-xl bg-gray-800/50 backdrop-blur-sm transition-all duration-300 ${social.color}`}
                        title={social.name}
                        onClick={handleCloseSidebar}
                      >
                        <social.icon className="w-4 h-4" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Get in Touch Button */}
                <div className="mt-4 relative z-10">
                  <a
                    href="mailto:samuel.tagoe@email.com"
                    className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-4 py-3 rounded-xl text-sm font-medium hover:from-cyan-500 hover:to-blue-500 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30"
                    onClick={handleCloseSidebar}
                  >
                    <Mail className="w-4 h-4" />
                    Get In Touch
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <MediaGallery {...gallery} />
    </>
  );
}

// src/components/layout/PortfolioDesktopTabs.tsx
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  FileText,
  FolderOpen,
  PenTool,
  MessageSquare
} from 'lucide-react';

const navigationItems = [
  { name: 'About', path: '/', icon: User },
  { name: 'Resume', path: '/resume', icon: FileText },
  { name: 'Projects', path: '/projects', icon: FolderOpen },
  { name: 'Blog', path: '/blog', icon: PenTool },
  { name: 'Wall', path: '/wall', icon: MessageSquare }
];

export function PortfolioDesktopTabs() {
  const location = useLocation();

  return (
    <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:block">
      <div className="flex flex-col items-end gap-2 p-3 bg-gray-900/80 backdrop-blur-xl rounded-2xl shadow-2xl shadow-black/50 border border-gray-700/30">
        {navigationItems.map((item) => {
          const isActive = location.pathname === item.path ||
                          (item.path === '/' && location.pathname === '/');

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className="relative flex items-center justify-end group transition-all duration-300"
            >
              {/* Text label that appears on hover */}
              <motion.span
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 0, x: 10 }}
                whileHover={{ opacity: 1, x: 0 }}
                className={`text-sm font-medium absolute right-full mr-3 whitespace-nowrap ${
                  isActive ? 'text-cyan-400' : 'text-gray-300'
                }`}
              >
                {item.name}
              </motion.span>

              {/* Icon container with active indicator */}
              <div className="relative">
                {/* Active indicator - accent color background */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className="absolute inset-0 bg-cyan-400 rounded-xl"
                    />
                  )}
                </AnimatePresence>

                {/* Icon with appropriate coloring */}
                <div className={`p-3 rounded-xl relative z-10 transition-all duration-300 ${
                  isActive
                    ? 'text-white'
                    : 'text-gray-400 group-hover:text-white group-hover:bg-gray-700/50'
                }`}>
                  <item.icon className="w-5 h-5" />
                </div>
              </div>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}

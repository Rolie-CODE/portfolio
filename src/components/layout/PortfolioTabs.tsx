// src/components/layout/PortfolioTabs.tsx
import { NavLink, useLocation } from 'react-router-dom';
import {
  User,
  FileText,
  FolderOpen,
  PenTool,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navigationItems = [
  { name: 'About', path: '/', icon: User },
  { name: 'Resume', path: '/resume', icon: FileText },
  { name: 'Projects', path: '/projects', icon: FolderOpen },
  { name: 'Blog', path: '/blog', icon: PenTool },
  { name: 'Wall', path: '/wall', icon: MessageSquare }
];

export function PortfolioTabs() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md md:hidden">
      <div className="flex justify-around items-center bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl shadow-black/50 py-4 px-6 border border-gray-700/30">
        {navigationItems.map((item) => {
          const isActive = location.pathname === item.path ||
                          (item.path === '/' && location.pathname === '/');

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className="relative flex flex-col items-center justify-center transition-all duration-300 ease-in-out group"
            >
              <div className={`p-3 rounded-full transition-all duration-300 ease-in-out ${
                isActive
                  ? 'bg-cyan-400/10 transform scale-110'
                  : 'bg-transparent hover:bg-gray-700/50'
              }`}>
                <item.icon className={`w-6 h-6 transition-all duration-300 ease-in-out ${
                  isActive ? 'text-cyan-400' : 'text-gray-400 group-hover:text-white'
                }`} />
              </div>

              {/* Active indicator */}
              <AnimatePresence>
                {isActive && (
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-cyan-400"
                  />
                )}
              </AnimatePresence>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}

// src/components/layout/PortfolioLayout.tsx
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PortfolioSidebar } from './PortfolioSidebar';
import { PortfolioNavbar } from './PortfolioNavbar';
import { PortfolioTabs } from './PortfolioTabs';
import { PortfolioDesktopTabs } from './PortfolioDesktopTabs';
import { useIsMobile } from '../../hooks/use-mobile';

export function PortfolioLayout() {
  const isMobile = useIsMobile();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black">
      {isMobile && <PortfolioNavbar />}

      <div className="flex justify-center items-start min-h-screen p-4 md:p-6 lg:p-8 pb-24 md:pb-6 lg:pr-24">
        {/* Main container with centered layout */}
        <div className="w-full max-w-7xl flex flex-col md:flex-row gap-6 md:gap-8">
          {/* Sidebar - fixed width, hidden on mobile */}
          {!isMobile && (
            <div className="w-80 flex-shrink-0">
              <PortfolioSidebar />
            </div>
          )}

          {/* Main content area */}
          <div className="flex-1 min-w-0">
            <main className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/30 shadow-xl overflow-hidden">
              <div className="h-full">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  <Outlet />
                </motion.div>
              </div>
            </main>
          </div>
        </div>
      </div>

      {/* Add appropriate navigation based on screen size */}
      {isMobile ? <PortfolioTabs /> : <PortfolioDesktopTabs />}
    </div>
  );
}

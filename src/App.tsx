import { lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PortfolioLayout } from './components/layout/PortfolioLayout';
import { About } from './pages/About';

// About is the landing page, so it ships with the main bundle. The other
// pages load on demand, and are fetched in the background once the browser
// is idle so moving between tabs stays instant.
const loadResume = () => import("./pages/Resume");
const loadProjects = () => import("./pages/Projects");
const loadProjectDetail = () => import("./pages/ProjectDetail");
const loadNotFound = () => import("./pages/NotFound");

const Resume = lazy(loadResume);
const Projects = lazy(loadProjects);
const ProjectDetail = lazy(loadProjectDetail);
const NotFound = lazy(loadNotFound);

function usePrefetchPages() {
  useEffect(() => {
    const prefetch = () => {
      loadResume();
      loadProjects();
      loadProjectDetail();
      loadNotFound();
    };
    if ("requestIdleCallback" in window) {
      const handle = window.requestIdleCallback(prefetch, { timeout: 3000 });
      return () => window.cancelIdleCallback(handle);
    }
    const handle = setTimeout(prefetch, 1500);
    return () => clearTimeout(handle);
  }, []);
}

function App() {
  usePrefetchPages();

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<PortfolioLayout />}>
            <Route index element={<About />} />
            <Route path="resume" element={<Resume />} />
            <Route path="projects" element={<Projects />} />
            <Route path="projects/:id" element={<ProjectDetail />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;

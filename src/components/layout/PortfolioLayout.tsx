import { useEffect, useRef } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { MotionConfig } from "framer-motion";
import { ThemeToggle } from "@/components/ThemeToggle";
import "@/portfolio.css";

const navigation = [
  ["/", "About"],
  ["/projects", "Projects"],
  ["/resume", "Resume"],
  ["/wall", "Guestbook"],
];

export function PortfolioLayout() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (previousPath.current !== pathname) {
      document.getElementById("main-content")?.focus({ preventScroll: true });
      previousPath.current = pathname;
    }
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-shell">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <header className="site-header">
          <Link to="/" className="wordmark" aria-label="Samuel Tagoe, home">
            <span className="monogram">
              st<span>.</span>
            </span>
            <span>
              Samuel Tagoe
              <span className="wordmark-caption">SOFTWARE ENGINEER</span>
            </span>
          </Link>
          <nav aria-label="Main navigation" className="site-nav">
            {navigation.map(([path, label]) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <ThemeToggle />
            <a className="header-contact" href="mailto:jhay@luxid.dev">
              Let’s talk <ArrowUpRight size={16} />
            </a>
          </div>
        </header>
        <main
          id="main-content"
          tabIndex={-1}
          className={pathname === "/" ? "home-content" : "inner-content"}
        >
          <Outlet />
        </main>
        <footer className="site-footer">
          <div>
            <Link to="/" className="footer-name">
              Samuel Tagoe<span>.</span>
            </Link>
            <p>Thoughtfully built. Always evolving.</p>
          </div>
          <div className="footer-socials">
            <a
              href="https://github.com/jhayonline"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/samuel-tagoe-9116472b4/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a href="mailto:jhay@luxid.dev" aria-label="Email Samuel">
              <Mail size={18} />
            </a>
          </div>
          <span className="footer-location">
            Accra, Ghana · {new Date().getFullYear()}
          </span>
        </footer>
      </div>
    </MotionConfig>
  );
}

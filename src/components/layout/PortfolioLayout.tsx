import { Suspense, useEffect, useRef } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { MotionConfig } from "framer-motion";
import { ThemeToggle } from "@/components/ThemeToggle";
import "@/portfolio.css";
import logo from "@/assets/logo.svg";

const navigation = [
  ["/", "About"],
  ["/projects", "Projects"],
  ["/resume", "Resume"],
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
          <Link to="/" className="wordmark" aria-label="Roland Yeboah Tenkorang, home">
            <img src={logo} alt="" className="wordmark-logo" width={31} height={40} />
            <span>
              Roland Yeboah Tenkorang
              <span className="wordmark-caption">BACKEND &amp; DATA</span>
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
            <a className="header-contact" href="mailto:rolandtenkoko@gmail.com">
              Let’s talk <ArrowUpRight size={16} />
            </a>
          </div>
        </header>
        <main
          id="main-content"
          tabIndex={-1}
          className={pathname === "/" ? "home-content" : "inner-content"}
        >
          <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
            <Outlet />
          </Suspense>
        </main>
        <footer className="site-footer">
          <div>
            <Link to="/" className="footer-name">
              Roland Yeboah Tenkorang <span>.</span>
            </Link>
            <p>Thoughtfully built. Always evolving.</p>
          </div>
          <div className="footer-socials">
            <a
              href="https://github.com/Rolie-CODE"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/roland-tenkorang-925945348/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a href="mailto:rolandtenkoko@gmail.com" aria-label="Email Roland">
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

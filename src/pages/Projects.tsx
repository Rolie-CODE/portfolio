import { usePageMeta } from "@/lib/usePageMeta";
import { Link, useSearchParams } from "react-router-dom";
import { useRef } from "react";
import { ArrowUpRight, Search, X, Github, Code2 } from "lucide-react";
import { projects } from "@/data/projects";

export default function Projects() {
  usePageMeta({
    title: "Projects",
    description:
      "Projects by Roland Yeboah Tenkorang: Pass the Aux, Transfer Window Prediction and ConVex, built with Python, FastAPI, Node.js and React.",
  });
  const [params, setParams] = useSearchParams();
  const search = params.get("q") || "";
  const input = useRef<HTMLInputElement>(null);
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true, preventScrollReset: true });
  };
  const filtered = projects.filter((project) =>
    `${project.name} ${project.description} ${project.technologies.join(" ")}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  return (
    <div className="projects-page">
      <div className="page-intro">
        <p className="eyebrow">The project collection</p>
        <h1>
          Built with curiosity.
          <br />
          <span>Made to be used.</span>
        </h1>
        <p>
          A closer look at what I’ve been building.
        </p>
      </div>
      <div className="collection-toolbar">
        <div className="search-field">
          <Search size={17} aria-hidden="true" />
          <input
            ref={input}
            aria-label="Search projects"
            placeholder="Search projects or technologies…"
            value={search}
            onChange={(e) => update("q", e.target.value)}
          />
          {search && (
            <button
              aria-label="Clear project search"
              onClick={() => {
                update("q", "");
                input.current?.focus();
              }}
            >
              <X size={17} />
            </button>
          )}
        </div>
        <span className="result-count" role="status">
          {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        </span>
      </div>
      <div className="project-collection">
        {filtered.map((project) => (
          <article className="collection-card" key={project.id}>
            <Link
              to={`/projects/${project.id}`}
              className="collection-image"
              aria-label={`Explore ${project.name}`}
            >
              <img
                src={project.images[0]}
                alt={`${project.name} preview`}
                loading="lazy"
              />
              <span className="live-label">
                <span />
                Live
              </span>
              <span className="image-action">
                <ArrowUpRight size={22} />
              </span>
            </Link>
            <div className="collection-body">
              <div className="collection-title">
                <h2>
                  <Link to={`/projects/${project.id}`}>{project.name}</Link>
                </h2>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.name} on GitHub`}
                  >
                    <Github size={18} />
                  </a>
                )}
              </div>
              <p>{project.description}</p>
              <div className="technology-tags">
                {project.keyTechnologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <div className="collection-bottom">
                <span>{project.timeline}</span>
                <Link to={`/projects/${project.id}`} className="text-link">
                  Explore project <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      {!filtered.length && (
        <div className="empty-results">
          <Code2 size={32} />
          <h2>No projects found</h2>
          <p>Try a different name or technology.</p>
          <button
            className="secondary-link"
            onClick={() => {
              setParams({});
              input.current?.focus();
            }}
          >
            Clear search
          </button>
        </div>
      )}
    </div>
  );
}

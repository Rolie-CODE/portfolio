import { usePageMeta } from "@/lib/usePageMeta";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Database,
  Smartphone,
  Mail,
  MapPin,
} from "lucide-react";
import portrait from "@/assets/me.webp";
import { projects } from "@/data/projects";

const services = [
  {
    icon: Database,
    title: "Built on solid foundations.",
    label: "Backend development",
    description:
      "Reliable APIs, thoughtful data models, and servers that keep working.",
    stack: "Python · FastAPI · Django",
  },
  {
    icon: BarChart3,
    title: "Answers hidden in the data.",
    label: "Data analysis",
    description:
      "Cleaning, exploring, and explaining data so it can guide real decisions.",
    stack: "Python · NumPy · pandas · SQL",
  },
  {
    icon: BrainCircuit,
    title: "Models that do real work.",
    label: "Machine learning",
    description:
      "Training, evaluating, and deploying models behind APIs people can use.",
    stack: "scikit-learn · FastAPI · Uvicorn",
  },
  {
    icon: Smartphone,
    title: "In your pocket.",
    label: "Mobile applications",
    description:
      "Mobile apps that connect to the APIs and models behind them.",
    stack: "React Native · Expo",
  },
];

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "rolandtenkoko@gmail.com",
    href: "mailto:rolandtenkoko@gmail.com",
  },
];

export function About() {
  usePageMeta({
    description:
      "Roland Yeboah Tenkorang is a computer science student in Accra, Ghana, building backend APIs, machine learning models and data-driven tools with Python, FastAPI and SQL.",
  });

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">Backend Developer & Data Analyst</p>
          <h1 id="hero-title">
            I build the systems behind the&nbsp;screen.
            <br />
            <span>Then I make the data&nbsp;talk.</span>
          </h1>
          <p className="hero-intro">Hey, I’m Roland</p>
          <p className="hero-description">
            A computer science student in Accra, Ghana. I build backend APIs and
            machine learning models, and use data to solve real problems.
          </p>
          <div className="hero-actions">
            <Link to="/projects" className="primary-link">
              Explore my work <ArrowUpRight size={17} />
            </Link>
            <a href="mailto:rolandtenkoko@gmail.com" className="secondary-link">
              Let’s talk <ArrowRight size={16} />
            </a>
          </div>
          <div className="hero-meta">
            <span>
              <MapPin size={13} /> Accra, Ghana
            </span>
            <span>University of Ghana</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="portrait-corner corner-top" aria-hidden="true" />
          <div className="portrait-corner corner-bottom" aria-hidden="true" />
          <div className="portrait">
            <img
              src={portrait}
              alt="Portrait of Roland Yeboah Tenkorang"
              fetchPriority="high"
            />
            <span className="portrait-caption">
              <span>
                THE HUMAN BEHIND THE CODE
                <span className="portrait-name">Roland Yeboah Tenkorang</span>
              </span>
            </span>
          </div>
          <div className="portrait-note">
            <span className="note-dot" /> A little curiosity. A lot of code.
          </div>
        </div>
      </section>
      <div className="craft-strip">
        <span className="craft-label">FROM INTERFACE TO INFRASTRUCTURE</span>
        <div>
          <span>Python</span>
          <span>SQL</span>
          <span>FastAPI</span>
          <span>Django</span>
          <span>NumPy</span>
          <span>JavaScript</span>
          <span>React Native</span>
        </div>
        <a href="#selected-work" aria-label="Scroll to selected work">
          <ArrowDown size={17} />
        </a>
      </div>
      <section className="home-section" id="selected-work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Less talk. More built.</h2>
          </div>
          <Link to="/projects" className="text-link">
            All projects <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="featured-grid">
          {projects.map((project) => (
            <Link
              to={`/projects/${project.id}`}
              key={project.id}
              className="featured-project"
            >
              <div className="project-preview">
                <div className="preview-toolbar" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span className="preview-address">
                    {new URL(project.liveUrl).host}
                  </span>
                  <ArrowUpRight size={12} />
                </div>
                <img
                  src={project.images[0]}
                  alt={`${project.name} website`}
                  loading="lazy"
                />
              </div>
              <div>
                <div className="featured-details">
                  <div>
                    <p className="project-category">{project.category}</p>
                    <h3>{project.name}</h3>
                  </div>
                  <span className="project-arrow">
                    <ArrowUpRight size={21} />
                  </span>
                </div>
                <p className="featured-description">{project.description}</p>
                <div className="technology-tags">
                  {project.keyTechnologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="home-section expertise-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">What I bring</p>
            <h2>Strong foundations. Useful answers.</h2>
          </div>
          <p className="section-aside">
            From the database
            <br />
            to the dashboard.
          </p>
        </div>
        <div className="expertise-grid">
          {services.map(({ icon: Icon, title, label, description, stack }) => (
            <article className="expertise-card" key={label}>
              <Icon size={23} strokeWidth={1.4} />
              <p className="expertise-label">{label}</p>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="expertise-stack">{stack}</span>
            </article>
          ))}
        </div>
      </section>
      <section className="about-story home-section">
        <div>
          <p className="eyebrow">A little more about me</p>
          <h2>
            Engineer by craft.
            <br />
            <span>Curious by nature.</span>
          </h2>
        </div>
        <div>
          <p>
            I’m Roland Yeboah Tenkorang. I’m studying Computer Science at the
            University of Ghana, with a growing focus on data analysis, backend
            engineering, and machine learning.
          </p>
          <p>
            I enjoy turning data into answers—whether that’s predicting a
            footballer’s market value, building the API behind an app, or
            helping a team run its day-to-day work a little better.
          </p>
          <Link to="/resume" className="text-link">
            The journey so far <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <section className="contact-panel">
        <div>
          <p className="eyebrow">Good things start with a conversation</p>
          <h2>
            Have something
            <br />
            in mind<span>?</span>
          </h2>
          <p>
            Whether it’s an API, a dataset or an internship, I’d love to hear
            about it.
          </p>
        </div>
        <a
          href="mailto:rolandtenkoko@gmail.com"
          className="contact-orb"
          aria-label="Email Roland to discuss your project"
        >
          <ArrowUpRight size={45} strokeWidth={1.3} />
        </a>
        <ul className="contact-links">
          {contactLinks.map(({ icon: Icon, label, value, href }) => (
            <li key={label}>
              <span>
                <Icon size={18} aria-hidden="true" />
                {label}
              </span>
              <a
                href={href}
                {...(href.startsWith("https") && {
                  target: "_blank",
                  rel: "noreferrer",
                })}
              >
                {value}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

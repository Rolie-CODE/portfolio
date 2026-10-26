import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  Monitor,
  Terminal,
  MapPin,
  Plus,
} from "lucide-react";
import portrait from "@/assets/me.jpg";
import { projects } from "@/data/projects";
import { useMediaGallery } from "@/hooks/useMediaGallery";
import { MediaGallery } from "@/components/MediaGallery";

const services = [
  {
    icon: Code2,
    title: "Interfaces that feel right.",
    label: "Frontend development",
    description:
      "Fast, accessible web experiences with care in every interaction.",
    stack: "React · TypeScript · Tailwind CSS",
  },
  {
    icon: Database,
    title: "Built on solid foundations.",
    label: "Backend development",
    description:
      "Reliable APIs, thoughtful data models, and systems that work together.",
    stack: "PHP · Go · PostgreSQL",
  },
  {
    icon: Terminal,
    title: "Closer to the machine.",
    label: "Systems programming",
    description:
      "Exploring how software works, from language design to low-level systems.",
    stack: "Rust · C++ · Python",
  },
  {
    icon: Monitor,
    title: "Beyond the browser.",
    label: "Desktop applications",
    description:
      "Practical tools that bring a seamless experience to the desktop.",
    stack: "Cross-platform software",
  },
];

export function About() {
  const gallery = useMediaGallery();
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">Full-stack developer & systems programmer</p>
          <h1 id="hero-title">
            Ideas into code.
            <br />
            Code into <span>impact.</span>
          </h1>
          <p className="hero-intro">Hey, I’m Samuel</p>
          <p className="hero-description">
            A software engineer in Accra, Ghana. I build thoughtful digital
            experiences and the systems behind them—with curiosity, care, and a
            love for solving real problems.
          </p>
          <div className="hero-actions">
            <Link to="/projects" className="primary-link">
              Explore my work <ArrowUpRight size={17} />
            </Link>
            <a href="mailto:jhay@luxid.dev" className="secondary-link">
              Let’s talk <ArrowRight size={16} />
            </a>
          </div>
          <div className="hero-meta">
            <span>
              <MapPin size={13} /> Accra, Ghana
            </span>
            <span>Building with purpose</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="portrait-corner corner-top" aria-hidden="true" />
          <div className="portrait-corner corner-bottom" aria-hidden="true" />
          <button
            className="portrait-button"
            onClick={() => gallery.openModal()}
            aria-label="Open Samuel’s photo and video gallery"
          >
            <img
              src={portrait}
              alt="Samuel Tagoe at Accra Technical University"
              fetchPriority="high"
            />
            <span className="portrait-caption">
              <span>
                THE HUMAN BEHIND THE CODE
                <span className="portrait-name">Samuel Tagoe</span>
              </span>
              <span className="portrait-plus">
                <Plus size={20} />
              </span>
            </span>
          </button>
          <div className="portrait-note">
            <span className="note-dot" /> A little curiosity. A lot of code.
          </div>
        </div>
      </section>
      <div className="craft-strip">
        <span className="craft-label">FROM INTERFACE TO INFRASTRUCTURE</span>
        <div>
          <span>React</span>
          <span>TypeScript</span>
          <span>PHP</span>
          <span>Go</span>
          <span>Rust</span>
          <span>PostgreSQL</span>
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
          {[projects[0], projects[4]].map((project, index) => (
            <Link
              to={`/projects/${project.id}`}
              key={project.id}
              className={`featured-project featured-project-${index}`}
            >
              <div
                className={`project-preview ${index === 0 ? "luxid-preview" : ""}`}
              >
                <div className="preview-toolbar" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span className="preview-address">
                    {index === 0 ? "luxid.dev" : "icampus.netlify.app"}
                  </span>
                  <ArrowUpRight size={12} />
                </div>
                <img
                  src={project.image}
                  alt={`${project.name} interface`}
                  loading="lazy"
                />
              </div>
              <div className="featured-details">
                <div>
                  <p className="project-category">
                    {index === 0
                      ? "OPEN-SOURCE FRAMEWORK"
                      : "CAMPUS MANAGEMENT"}
                  </p>
                  <h3>{project.name}</h3>
                </div>
                <span className="project-arrow">
                  <ArrowUpRight size={21} />
                </span>
              </div>
              <p className="featured-description">
                {index === 0
                  ? "Making modern PHP a joy to build with."
                  : "Connecting students to a simpler campus experience."}
              </p>
            </Link>
          ))}
        </div>
      </section>
      <section className="home-section expertise-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">What I bring</p>
            <h2>The details make the difference.</h2>
          </div>
          <p className="section-aside">
            From the first interaction
            <br />
            to the last line of code.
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
            I’m Samuel Tagoe, also known as Jhay. I’m studying Computer Science
            at Accra Technical University and building AlgoriX, the tech startup
            I founded.
          </p>
          <p>
            I enjoy getting under the surface of things—whether that’s creating
            a programming language, building a framework, or figuring out how to
            make someone’s everyday work a little easier.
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
          <p>Let’s turn it into something people love to use.</p>
        </div>
        <a
          href="mailto:jhay@luxid.dev"
          className="contact-orb"
          aria-label="Email Samuel to discuss your project"
        >
          <ArrowUpRight size={45} strokeWidth={1.3} />
        </a>
        <a className="contact-email" href="mailto:jhay@luxid.dev">
          jhay@luxid.dev <ArrowUpRight size={15} />
        </a>
      </section>
      <MediaGallery {...gallery} />
    </>
  );
}

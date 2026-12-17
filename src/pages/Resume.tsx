import { ArrowUpRight, Download } from "lucide-react";

type Job = {
  company: string;
  url: string;
  title: string;
  dates: string[];
  summary: string;
  work: [title: string, detail: string][];
};

const jobs: Job[] = [
  {
    company: "GLICO Health Insurance",
    url: "https://glicohealth.com",
    title: "Software Engineer",
    dates: ["15 Nov 2026 to present"],
    summary: "Full-time contract, based in Accra, Ghana.",
    work: [],
  },
  {
    company: "ChopBox",
    url: "https://chopboxonline.com",
    title: "Software Engineer",
    dates: [
      "15 Nov 2026 to present, part-time",
      "Aug to 12 Nov 2026, full-time",
    ],
    summary:
      "A WhatsApp commerce platform that takes a customer from search to quote to paid order in conversation. Four services in Go and Laravel, built on Meta’s Cloud API. Now remote.",
    work: [
      [
        "Catalogue and pricing",
        "One source of truth for 14,600+ products and 16,000+ vendor offers. Customer-facing clients never receive vendor cost.",
      ],
      [
        "Payments",
        "Paystack and MTN Mobile Money behind one idempotent ledger.",
      ],
      [
        "Product rules",
        "An engine that decides which products are fit to sell. Each rule runs in both SQL and PHP, with tests asserting that they agree.",
      ],
      [
        "Competitor prices",
        "A scraper that answers customer price objections with live market data.",
      ],
    ],
  },
  {
    company: "SLINTTech",
    url: "https://slinttech.org",
    title: "Software Engineer",
    dates: ["Jan 2024 to present, remote"],
    summary:
      "A global ed-tech platform for mentorship, career pathways, and skill-based learning.",
    work: [
      [
        "Full stack",
        "Built and shipped it, from the PostgreSQL schema to the production React dashboard.",
      ],
      [
        "One Rust service",
        "Replaced 47 TypeScript serverless functions using Salvo and SeaORM, which removed per-request cold starts and gave every request one shared connection pool.",
      ],
      [
        "Access control",
        "JWT authentication with admin, mentor, and mentee roles guarding all 47 endpoints.",
      ],
      [
        "Payments, uploads, and email",
        "Paystack memberships, signed Cloudinary contract uploads, and Brevo email on an async queue, so delivery never blocks a request.",
      ],
    ],
  },
  {
    company: "DrAnaDental",
    url: "https://dr-ana.netlify.app",
    title: "Full-Stack Software Engineer",
    dates: ["Aug 2025, freelance"],
    summary: "A production-ready website for a dental clinic.",
    work: [
      [
        "Appointments",
        "A booking interface with form handling and validation.",
      ],
      [
        "Service catalogue",
        "Clear sections for general, cosmetic, and restorative care.",
      ],
    ],
  },
];

const skills: [group: string, items: string[]][] = [
  ["Languages", ["Rust", "PHP", "TypeScript", "Python", "C++", "Lua", "Dart"]],
  [
    "Frameworks",
    ["React", "Vue", "Flutter", "GPUI", "Laravel", "Axum", "Luxid"],
  ],
  ["Databases", ["PostgreSQL", "MySQL", "SQLite"]],
  [
    "Tools",
    ["Git", "GitHub", "Postman", "Neovim", "Arch Linux", "macOS", "Obsidian"],
  ],
];

const education = [
  {
    institution: "Accra Technical University",
    degree: "BSc Computer Science",
    period: "2024 to 2027 (expected), Accra",
    achievements: [
      "Was personally appointed by the HOD of Computer Science to re-build the iCAMPUS system",
      "Active member of Computer Science Society",
      "Participant in a 2024 Web3 hackathon",
    ],
  },
  {
    institution: "Amasaman Senior High Technical School (AMASTECH)",
    degree: "West African Senior School Certificate Examination (WASSCE)",
    period: "2019 to 2022, Accra",
    achievements: [
      "Graduated with a 3 year study in General Arts program",
      "Co-Founder of IT Club",
      "Represented and captained my school in the 2022 annual basketball competitions",
    ],
  },
  {
    institution: "Radiantway Preparatory School",
    degree: "Basic Education Certificate Examination (BECE)",
    period: "2016 to 2019, Accra",
    achievements: [
      "Honoured as the best performing student in Mathematics, ICT and English Language",
      "Served as a School Protocol Prefect for a year",
      "Participated in inter-school games competitions (Soccer)",
    ],
  },
];

export default function Resume() {
  return (
    <div className="resume-page">
      <header className="resume-header">
        <h1>Software engineer at GLICO Health Insurance.</h1>
        <div>
          <p>
            3+ years building web products and the backend systems behind them.
          </p>
          <a href="/Samuel_Tagoe_CV.pdf" download className="primary-link">
            Download CV <Download size={16} />
          </a>
        </div>
      </header>

      <section aria-label="Experience">
        {jobs.map((job) => (
          <article className="job" key={job.company}>
            <div className="job-heading">
              <h2>
                <a href={job.url} target="_blank" rel="noreferrer">
                  {job.company}
                  <ArrowUpRight size={22} aria-hidden="true" />
                </a>
              </h2>
              <p className="job-title">{job.title}</p>
              {job.dates.map((line) => (
                <p className="job-dates" key={line}>
                  {line}
                </p>
              ))}
            </div>
            <p className="job-summary">{job.summary}</p>
            {job.work.length > 0 && (
              <ul className="job-work">
                {job.work.map(([title, detail]) => (
                  <li key={title}>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </section>

      <section className="resume-skills">
        <h2>Skills</h2>
        <dl>
          {skills.map(([group, items]) => (
            <div key={group}>
              <dt>{group}</dt>
              {items.map((item) => (
                <dd key={item}>{item}</dd>
              ))}
            </div>
          ))}
        </dl>
      </section>

      <section className="resume-education">
        <h2>Education</h2>
        <ul>
          {education.map((school) => (
            <li key={school.institution}>
              <h3>{school.institution}</h3>
              <p>{school.degree}</p>
              <p className="job-dates">{school.period}</p>
              <ul>
                {school.achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

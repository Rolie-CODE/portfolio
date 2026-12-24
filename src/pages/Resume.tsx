import { ArrowUpRight, Download } from "lucide-react";
import { usePageMeta } from "@/lib/usePageMeta";

type Job = {
  company: string;
  url?: string;
  title: string;
  dates: string[];
  summary: string;
  work: [title: string, detail: string][];
};

const jobs: Job[] = [
  {
    company: "Nova Create Hub",
    title: "Backend Developer Intern",
    dates: ["Sep 2026 to present, Accra"],
    summary: "Backend work on Nova Create Hub's web applications.",
    work: [
      ["APIs", "Built backend APIs for Nova Create Hub web applications."],
      ["Debugging", "Debugged server code and fixed data handling issues."],
      [
        "Documentation",
        "Updated backend documentation for team handoff and review.",
      ],
    ],
  },
  {
    company: "Passa",
    title: "Operations Lead",
    dates: ["Aug 2026 to present, Accra"],
    summary:
      "Leading a team to make sure operational processes and procedures are followed efficiently and effectively.",
    work: [
      [
        "Daily operations",
        "Coordinated daily operations across Passa teams and workstreams.",
      ],
      ["Quality", "Supported quality checks and handled service issues."],
      [
        "Training",
        "Trained staff on Passa procedures, policies, and service standards.",
      ],
    ],
  },
  {
    company: "Career Ghana",
    title: "Python Developer Intern",
    dates: ["Sep 2026 to Oct 2026, Accra"],
    summary: "Python tools that help people plan their careers.",
    work: [
      [
        "Career path prediction",
        "Developed a model that helps users make informed career planning decisions.",
      ],
      [
        "Resume keyword checker",
        "Built a checker that aligns resumes with the keywords job applications look for.",
      ],
      ["Career quiz", "Designed a CLI career quiz to guide users."],
    ],
  },
];

const skills: [group: string, items: string[]][] = [
  ["Languages", ["Python", "SQL", "JavaScript"]],
  ["Frameworks", ["FastAPI", "Django", "Uvicorn", "React Native", "Expo"]],
  [
    "Data & ML",
    [
      "NumPy",
      "Data preprocessing",
      "Model training & evaluation",
      "ML pipelines",
      "Model deployment",
    ],
  ],
  [
    "Practices",
    [
      "REST API integration",
      "Database management",
      "Technical documentation",
      "Team leadership",
    ],
  ],
];

const education = [
  {
    institution: "University of Ghana",
    degree: "BSc Computer Science",
    period: "Accra",
    achievements: [] as string[],
  },
  {
    institution: "Achimota School",
    degree: "High School Diploma",
    period: "Completed Oct 2024, Achimota",
    achievements: [] as string[],
  },
];

export default function Resume() {
  usePageMeta({
    title: "Resume",
    description:
      "Experience, skills and education of Roland Yeboah Tenkorang: backend developer intern at Nova Create Hub and computer science student at the University of Ghana.",
  });

  return (
    <div className="resume-page">
      <header className="resume-header">
        <div>
          <p className="eyebrow">Resume</p>
          <h1>Backend developer intern at Nova Create Hub.</h1>
        </div>
        <div className="resume-header-aside">
          <p>
            Computer Science student seeking data analyst internships and
            apprenticeships.
          </p>
          <a href="/Roland_Tenkorang_CV.pdf" download className="primary-link">
            Download CV <Download size={16} />
          </a>
        </div>
      </header>

      <section className="resume-section" aria-labelledby="experience-title">
        <h2 id="experience-title" className="resume-section-title">
          Experience
        </h2>
        <ol className="timeline">
          {jobs.map((job) => (
            <li className="job" key={job.company}>
              <div className="job-when">
                {job.dates.map((line) => (
                  <p className="job-dates" key={line}>
                    {line}
                  </p>
                ))}
              </div>
              <article className="job-card">
                <header className="job-heading">
                  <h3>
                    {job.url ? (
                      <a href={job.url} target="_blank" rel="noreferrer">
                        {job.company}
                        <ArrowUpRight size={20} aria-hidden="true" />
                      </a>
                    ) : (
                      job.company
                    )}
                  </h3>
                  <p className="job-title">{job.title}</p>
                </header>
                <p className="job-summary">{job.summary}</p>
                {job.work.length > 0 && (
                  <ul className="job-work">
                    {job.work.map(([title, detail]) => (
                      <li key={title}>
                        <h4>{title}</h4>
                        <p>{detail}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section className="resume-section" aria-labelledby="skills-title">
        <h2 id="skills-title" className="resume-section-title">
          Skills
        </h2>
        <div className="skill-groups">
          {skills.map(([group, items]) => (
            <div className="skill-group" key={group}>
              <h3>{group}</h3>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="resume-section" aria-labelledby="education-title">
        <h2 id="education-title" className="resume-section-title">
          Education
        </h2>
        <ul className="education-list">
          {education.map((school) => (
            <li className="education-card" key={school.institution}>
              <h3>{school.institution}</h3>
              <p>{school.degree}</p>
              <p className="job-dates">{school.period}</p>
              {school.achievements.length > 0 && (
                <ul>
                  {school.achievements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

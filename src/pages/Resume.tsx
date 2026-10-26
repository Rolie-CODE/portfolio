import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import {
  User,
  FileText,
  FolderOpen,
  PenTool,
  MessageSquare,
  GraduationCap,
  Briefcase,
  Award,
  Calendar,
  MapPin,
  ExternalLink,
  Download,
} from "lucide-react";

import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiCplusplus,
  SiGo,
  SiRust,
  SiPhp,
  SiReact,
  SiNodedotjs,
  SiAdonisjs,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiRedis,
  SiDocker,
  SiLinux,
  SiGit,
  SiPostman,
  SiGooglechrome,
  SiFlask,
  SiDjango,
  SiSpringboot,
} from "react-icons/si";

import { FaJava } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { SQLiteIcon } from "@/components/icons/SQLiteIcon";
import { FiberIcon } from "@/components/icons/FiberIcon";
import { SalvoIcon } from "@/components/icons/SalvoIcon";

const navigationItems = [
  { name: "About", path: "/", icon: User },
  { name: "Resume", path: "/resume", icon: FileText },
  { name: "Projects", path: "/projects", icon: FolderOpen },
  { name: "Blog", path: "/blog", icon: PenTool },
  { name: "Wall", path: "/wall", icon: MessageSquare },
];

const education = [
  {
    institution: "Accra Technical University",
    degree: "Bachelor of Technology in Computer Science",
    location: "Accra, Ghana",
    period: "2024 - 2027 (Expected)",
    status: "3rd Year",
    achievements: [
      "Was personally appointed by the HOD of Computer Science to re-build the iCAMPUS system",
      "Active member of Computer Science Society",
      "Participant in a 2024 Web3 hackathon",
    ],
  },
  {
    institution: "Amasaman Senior High Technical School (AMASTECH)",
    degree: "West African Senior School Certificate Examination (WASSCE)",
    location: "Accra, Ghana",
    period: "2019 - 2022",
    status: "Snr High",
    achievements: [
      "Graduated with a 3 year study in General Arts program",
      "Co-Founder of IT Club",
      "Represented and captained my school in the 2022 annual basketbal competitions",
    ],
  },
  {
    institution: "Eden Ridge International School",
    degree: "Basic Education Certificate Examination (BECE)",
    location: "Accra, Ghana",
    period: "2016 - 2019",
    status: "Jnr High",
    achievements: [
      "Honoured as the best performing student in Mathematics, ICT and English Language.",
      "Served as a School Protocol Prefect for a year",
      "Participated in inter-school games competitions (Soccer)",
    ],
  },
];

const experience = [
  {
    title: "Software Engineer & Executive Board Member",
    company: "SLINT-Tech",
    type: "Non-Profit Org.",
    location: "Accra, Ghana",
    period: "Jan 2025 - Present",
    description:
      "Contributing to technology initiatives for social impact and community development.",
    achievements: [
      "Co-developed official landing page website to allows users to register for mentorship programs",
      "Led workshops on web development for 200+ students",
      "Mentored intern developers in modern web technologies",
    ],
  },
  {
    title: "Founder & CEO",
    company: "AlgoriX",
    type: "Tech Startup",
    location: "Accra, Ghana",
    period: "2024 - Present",
    description:
      "Leading a innovative tech startup focused on algorithmic solutions and automated trading platforms.",
    achievements: [
      "Solo built the official landing page of AlgoriX",
      "Oversea and manage the affairs of AlgoriX",
      "Led development team of 6 engineers across full-stack development",
    ],
  },
  {
    title: "Team Captain",
    company: "MSSBC AFRICA SHOOTING STARS",
    type: "Sports Leadership",
    location: "Accra, Ghana",
    period: "2023 - Present",
    description:
      "Leading an international basketball team with focus on strategy, team coordination, and performance optimization.",
    achievements: [
      "Led team to regional championship finals",
      "Improved team coordination and communication strategies",
      "Organized training schedules and team building activities",
    ],
  },
];

// const skills = {
//   'Programming Languages': ['JavaScript','TypeScript', 'Python', 'C/C++', 'Java', 'Go', 'Rust', 'PHP'],
//   'Web Technologies': ['ReactJS', 'NodeJS', 'AdonisJS', 'Laravel', 'Fiber', 'Salvo'],
//   'Desktop Technologies': ['Tauri', 'ReactJS', 'TypeScript', 'Rust'],
//   'Databases': ['SQL', 'MongoDB', 'Redis'],
//   'Tools & Platforms': ['Git', 'Docker', 'Linux', 'Terminal', 'VScode', 'PostMan', 'ChromeDevTools']
// };

const skills = [
  {
    category: "Programming Languages",
    items: [
      { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
      { name: "TypeScript", icon: SiTypescript, color: "text-blue-500" },
      { name: "Python", icon: SiPython, color: "text-green-400" },
      { name: "C/C++", icon: SiCplusplus, color: "text-blue-400" },
      { name: "Java", icon: FaJava, color: "text-red-500" },
      { name: "Go", icon: SiGo, color: "text-cyan-400" },
      { name: "Rust", icon: SiRust, color: "text-orange-500" },
      { name: "PHP", icon: SiPhp, color: "text-indigo-400" },
    ],
  },
  {
    category: "Web Technologies",
    items: [
      { name: "ReactJS", icon: SiReact, color: "text-cyan-400" },
      { name: "NodeJS", icon: SiNodedotjs, color: "text-green-500" },
      { name: "AdonisJS", icon: SiAdonisjs, color: "text-purple-500" },
      { name: "Laravel", icon: SiLaravel, color: "text-red-500" },
      { name: "Flask", icon: SiFlask, color: "text-gray-300" },
      // { name: "Django", icon: SiDjango, color: "text-green-600" },
      // { name: "Salvo (Rust)", icon: SalvoIcon, color: "text-orange-500" },
      // { name: "Fiber (Go)", icon: FiberIcon, color: "text-green-500" },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "text-blue-500" },
      // { name: "SQLite", icon: SQLiteIcon, color: "text-gray-400" },
      { name: "MongoDB", icon: SiMongodb, color: "text-green-500" },
      { name: "MySQL", icon: SiMysql, color: "text-blue-400" },
      { name: "Redis", icon: SiRedis, color: "text-red-500" },
    ],
  },
  {
    category: "Tools & Platforms",
    items: [
      { name: "Git", icon: SiGit, color: "text-orange-500" },
      { name: "Docker", icon: SiDocker, color: "text-blue-400" },
      { name: "Linux", icon: SiLinux, color: "text-yellow-500" },
      { name: "VS Code", icon: VscVscode, color: "text-blue-500" },
      { name: "Postman", icon: SiPostman, color: "text-orange-400" },
      {
        name: "Chrome DevTools",
        icon: SiGooglechrome,
        color: "text-yellow-400",
      },
    ],
  },
];

export default function Resume() {
  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/SamuelTagoeProfessionalCV.pdf";
    link.download = "Samuel_Tagoe_Professional_CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gray-800 text-white">
      {/* Main Content */}
      <div className="px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {/* Header */}
          <div>
            <h1 className="text-4xl font-bold text-white mb-6">Resume</h1>
            <div className="w-16 h-1 bg-cyan-400 mb-6"></div>
            <p className="text-gray-300 leading-relaxed text-lg mb-6">
              My professional journey, education, and experience in software
              engineering and leadership.
            </p>
            <button onClick={handleDownloadResume} className="primary-link">
              <Download className="w-4 h-4" />
              Download Resume
            </button>
          </div>

          {/* Skills */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-cyan-600 rounded-lg">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">
                Technical Skills
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {skills.map((group) => (
                <div
                  key={group.category}
                  className="content-panel rounded-xl p-6"
                >
                  <h3 className="text-lg font-semibold text-white mb-4">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {group.items.map(({ name, icon: Icon, color }) => (
                      <div key={name} className="relative group">
                        <Icon
                          className={`w-10 h-10 ${color} cursor-pointer transition-transform duration-200 group-hover:scale-110`}
                        />
                        {/* Tooltip */}
                        <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm text-gray-200 bg-gray-800 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                          {name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-cyan-600 rounded-lg">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">Experience</h2>
            </div>

            <div className="space-y-6">
              {experience.map((exp, index) => (
                <div key={index} className="relative">
                  {/* vertical timeline line — hidden on mobile */}
                  {index < experience.length - 1 && (
                    <div
                      className="absolute left-6 top-16 w-px h-20 bg-gradient-to-b from-cyan-500 to-blue-500 opacity-30 hidden sm:block"
                      aria-hidden="true"
                    />
                  )}

                  <div className="content-panel rounded-xl p-4 sm:p-6 hover:bg-gray-650 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Briefcase className="w-6 h-6 text-white" />
                      </div>

                      <div className="flex-1 space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                          <div>
                            <h3 className="text-xl font-semibold text-white">
                              {exp.title}
                            </h3>
                            <p className="text-cyan-400 font-medium">
                              {exp.company}
                            </p>
                            <div className="flex items-center gap-4 text-sm text-gray-300 mt-2">
                              <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                <span>{exp.location}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                <span>{exp.period}</span>
                              </div>
                            </div>
                          </div>

                          <span className="px-1.5 sm:px-3 py-0.5 sm:py-1 bg-gray-600 text-gray-200 rounded-full text-[10px] sm:text-sm text-center w-fit whitespace-nowrap">
                            {exp.type}
                          </span>
                        </div>

                        <p className="text-gray-300 leading-relaxed">
                          {exp.description}
                        </p>

                        <div>
                          <h4 className="font-semibold text-white mb-3">
                            Key Achievements
                          </h4>
                          <ul className="space-y-2">
                            {exp.achievements.map((achievement, i) => (
                              <li
                                key={i}
                                className="text-gray-300 text-sm flex items-start gap-2"
                              >
                                <Award className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                                <span>{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-cyan-600 rounded-lg">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">Education</h2>
            </div>

            {education.map((edu, index) => (
              <div key={index} className="content-panel rounded-xl p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-cyan-400 font-medium">
                      {edu.institution}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-300">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{edu.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{edu.period}</span>
                      </div>
                    </div>
                  </div>
                  <span className="px-1.5 sm:px-3 py-0.5 sm:py-1 bg-cyan-600 text-white rounded-full text-[10px] sm:text-sm text-center w-fit whitespace-nowrap">
                    {edu.status}
                  </span>
                </div>

                <div className="border-t border-gray-600 pt-4">
                  <h4 className="font-semibold text-white mb-2">
                    Key Achievements
                  </h4>
                  <ul className="space-y-2">
                    {edu.achievements.map((achievement, i) => (
                      <li
                        key={i}
                        className="text-gray-300 text-sm flex items-start gap-2"
                      >
                        <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="text-center">
            <div className="content-panel rounded-xl p-8">
              <h2 className="text-2xl font-bold text-white mb-4">
                Let's Work Together
              </h2>
              <p className="text-gray-300 max-w-xl mx-auto mb-6">
                I'm always open to discussing new opportunities, collaborations,
                or just connecting with fellow developers and entrepreneurs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="mailto:jhay@luxid.dev"
                  className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-medium hover:from-cyan-400 hover:to-blue-400 transition-all duration-300 inline-flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  Get In Touch
                </a>
                <button
                  onClick={handleDownloadResume}
                  className="px-6 py-3 border border-gray-600 text-gray-200 rounded-lg font-medium hover:border-cyan-500/40 transition-all duration-300 inline-flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

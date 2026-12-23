import passTheAux from "@/assets/passtheaux-room.png";
import transferWindow from "@/assets/transfer-window-docs.png";
import convex from "@/assets/convex-card.png";

export const projects = [
  {
    id: 1,
    name: "Pass the Aux",
    category: "MUSIC SHARING PLATFORM",
    description:
      "A music sharing platform where users get to experience music from the perspectives of others.",
    image: passTheAux,
    technologies: ["Node.js", "Express", "Socket.IO", "JavaScript"],
    timeline: "December 2026",
    languages: ["JavaScript", "HTML"],
    liveUrl: "https://songswap-8cg2.onrender.com/",
    githubUrl: "https://github.com/Rolie-CODE/songswap",
  },
  {
    id: 2,
    name: "Transfer Window Prediction",
    category: "MACHINE LEARNING API",
    description:
      "A machine learning and API service designed to estimate football (soccer) player market valuations (€) based on on-pitch performance statistics.",
    image: transferWindow,
    technologies: ["Python", "scikit-learn", "pandas", "FastAPI"],
    timeline: "September 2026",
    languages: ["Python", "Jupyter Notebook"],
    liveUrl: "https://transfer-window-prediction.onrender.com/docs",
    githubUrl: "https://github.com/Rolie-CODE/Transfer-Window-Prediction",
  },
  {
    id: 3,
    name: "ConVex",
    category: "STUDY REWARDS APP",
    description:
      "A mobile-first study app that rewards students for focused, verified study sessions with Knowledge Points they can redeem for mobile money.",
    image: convex,
    technologies: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
    timeline: "July to September 2026",
    languages: ["Python", "TypeScript"],
    liveUrl: "https://convex-xi-seven.vercel.app/",
    githubUrl: "https://github.com/Con2ave/Convex-",
  },
];

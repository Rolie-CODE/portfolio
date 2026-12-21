import passTheAux from "@/assets/passtheaux-room.png";
import transferWindow from "@/assets/transfer-window-docs.png";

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
];

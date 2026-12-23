import passTheAuxRoom from "@/assets/passtheaux-room.webp";
import transferWindowDocs from "@/assets/transfer-window-docs.webp";
import convexCard from "@/assets/convex-card.webp";

export type Project = {
  id: number;
  name: string;
  /** Short label shown above the name on project cards. */
  category: string;
  /** The few technologies shown on project cards. */
  keyTechnologies: string[];
  description: string;
  detailedDescription: string;
  /** Screenshots; the first one is used on project cards. */
  images: string[];
  /** Every technology, shown on the project page and used by search. */
  technologies: string[];
  timeline: string;
  languages: string[];
  liveUrl: string;
  githubUrl: string;
  teamSize: string;
  challenges: string[];
  solutions: string[];
  features: string[];
};

export const projects: Project[] = [
  {
    id: 1,
    name: "Pass the Aux",
    category: "MUSIC SHARING PLATFORM",
    keyTechnologies: ["Node.js", "Express", "Socket.IO", "JavaScript"],
    description:
      "A music sharing platform where users get to experience music from the perspectives of others.",
    detailedDescription: `Pass the Aux pairs you with an anonymous stranger. You each send a song, listen to the other's pick, rate it out of ten, and talk about it in a chat that resets with every match.

Songs play in full through Spotify. When you are done, you can move on to the next stranger and hear something new.`,
    images: [passTheAuxRoom],
    technologies: ["Node.js", "Express", "Socket.IO", "JavaScript", "HTML", "CSS"],
    timeline: "December 2026",
    languages: ["JavaScript", "HTML"],
    liveUrl: "https://songswap-8cg2.onrender.com/",
    githubUrl: "https://github.com/Rolie-CODE/songswap",
    teamSize: "1 developer",
    challenges: [
      "Phones drop the connection when you switch to Spotify to listen.",
      "An anonymous chat open to anyone invites spam and abuse.",
      "A rating means little if it is given before the song has been heard.",
    ],
    solutions: [
      "Keep each match open for two minutes after a disconnect, so you can come back to it.",
      "Limit how fast people can chat and skip, and only accept connections from the site itself.",
      "Unlock the rating after twenty seconds of listening.",
    ],
    features: [
      "Instant pairing with an anonymous stranger.",
      "Ratings from 1 to 10 with quick tags like Fresh find and Banger.",
      "A live chat for each match.",
      "Full songs through Spotify.",
    ],
  },
  {
    id: 2,
    name: "Transfer Window Prediction",
    category: "MACHINE LEARNING API",
    keyTechnologies: ["Python", "scikit-learn", "pandas", "FastAPI"],
    description:
      "A machine learning and API service designed to estimate football (soccer) player market valuations (€) based on on-pitch performance statistics.",
    detailedDescription: `Transfer Window Prediction estimates what a footballer is worth in euros from what they do on the pitch: goals, assists, minutes played, and yellow and red cards.

A regression model trained on historical appearances and market values does the estimating, and a FastAPI service answers requests for one player or a whole squad at once.`,
    images: [transferWindowDocs],
    technologies: ["Python", "scikit-learn", "pandas", "FastAPI", "Pydantic", "Uvicorn"],
    timeline: "September 2026",
    languages: ["Python", "Jupyter Notebook"],
    liveUrl: "https://transfer-window-prediction.onrender.com/docs",
    githubUrl: "https://github.com/Rolie-CODE/Transfer-Window-Prediction",
    teamSize: "1 developer",
    challenges: [
      "Market values and match appearances are recorded at different times.",
      "A model is only useful if others can reach it.",
      "Bad input should never produce a confident-looking valuation.",
    ],
    solutions: [
      "Join each appearance to the most recent market value before it.",
      "Serve the model through a FastAPI service with interactive documentation.",
      "Validate every request with Pydantic before it reaches the model.",
    ],
    features: [
      "Valuations from five on-pitch statistics.",
      "Single-player and batch predictions.",
      "Model information and health check endpoints.",
      "Interactive API documentation.",
    ],
  },
  {
    id: 3,
    name: "ConVex",
    category: "STUDY REWARDS APP",
    keyTechnologies: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
    description:
      "A mobile-first study app that rewards students for focused, verified study sessions with Knowledge Points they can redeem for mobile money.",
    detailedDescription: `ConVex turns studying into something students are rewarded for. Start a session, stay focused, and every verified minute earns Knowledge Points (KP), with bonuses for keeping a streak.

Points can be redeemed for Ghana mobile money. Guided sessions take a PDF or notes and generate a comprehension quiz, and leaderboards let friends compare points and streaks.`,
    images: [convexCard],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "Paystack",
      "Gemini",
    ],
    timeline: "July to September 2026",
    languages: ["Python", "TypeScript"],
    liveUrl: "https://convex-xi-seven.vercel.app/",
    githubUrl: "https://github.com/Con2ave/Convex-",
    teamSize: "1 developer",
    challenges: [
      "Rewards are only fair if the study time behind them is real.",
      "Points that turn into money must never be counted twice.",
      "A quiz should test the material the student actually studied.",
    ],
    solutions: [
      "Track each session with heartbeats and anti-cheat checks, and cap verified minutes per day and week.",
      "Record every point in a ledger and verify payments on the server.",
      "Generate each guided-session quiz from the uploaded material with Gemini.",
    ],
    features: [
      "Verified study sessions with pause, resume, and summaries.",
      "Knowledge Points, streak bonuses, and leaderboards.",
      "Mobile-money redemption and Paystack subscriptions.",
      "Guided sessions with AI-generated quizzes, and Google sign-in.",
    ],
  },
];

export const getProject = (id: string) =>
  projects.find((project) => String(project.id) === id);

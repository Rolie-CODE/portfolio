import osxland from "@/assets/osxland-desktop.webp";
import ryokai from "@/assets/ryokai-rack.webp";
import luxid from "@/assets/luxid-home.webp";
import marathon from "@/assets/marathon-home.webp";

export const projects = [
  {
    id: 1,
    name: "OsXLand",
    category: "OPEN-SOURCE MAC APP",
    description:
      "A desktop environment for macOS, set up in code. It tiles your windows, gives you ten workspaces, and puts the notch to work.",
    image: osxland,
    technologies: ["Swift", "SwiftUI", "AppKit", "Xenith"],
    timeline: "Since December 2026",
    status: "Building",
    languages: ["Swift", "Xenith"],
    liveUrl: "https://osxland-web.vercel.app",
    githubUrl: "https://github.com/jhayonline/OsXLand",
  },
  {
    id: 2,
    name: "Ryokai Studios",
    category: "CLOTHING STORE CONCEPT",
    description:
      "A clothing store you browse like a real rack. Slide the clothes along the rail, turn them round, and look at the stitching before you buy.",
    image: ryokai,
    technologies: ["Next.js", "React", "TypeScript", "WebGL"],
    timeline: "December 2026",
    status: "Live",
    languages: ["TypeScript", "GLSL"],
    liveUrl: "https://clothing-brand-zeta-five.vercel.app",
    // The repository is private.
    githubUrl: "",
  },
  {
    id: 3,
    name: "Luxid",
    category: "LUA WEB FRAMEWORK",
    description:
      "A backend framework for building JSON APIs in Lua. Write the controller, define the model, and the routing, sign-in, and tests are already connected.",
    image: luxid,
    technologies: ["Lua", "LuaJIT", "OpenResty", "SQLite"],
    timeline: "Since December 2026",
    status: "Building",
    languages: ["Lua", "Shell"],
    liveUrl: "https://luxid.dev",
    githubUrl: "https://github.com/jhayonline/luxid",
  },
  {
    id: 4,
    name: "Marathon Plus",
    category: "COMPANY WEBSITE",
    description:
      "The website for a technology and media company in Accra. It sorts what they do into four clear routes, and lets you watch how each one works.",
    image: marathon,
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    timeline: "December 2026",
    status: "Live",
    languages: ["TypeScript"],
    liveUrl: "https://themarathonplus-com.vercel.app",
    // There is no public repository.
    githubUrl: "",
  },
];

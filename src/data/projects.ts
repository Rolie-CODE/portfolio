import osxland from "@/assets/osxland-desktop.webp";
import ryokai from "@/assets/ryokai-rack.webp";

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
];

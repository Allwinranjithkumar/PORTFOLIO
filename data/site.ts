/** Personal details and links used across the site. */
export const site = {
  name: "Allwin R",
  /** On the first screen and beside the pass. */
  role: "Full-stack developer",
  /** Beside the rolling list of sections. */
  tagline: "Code. Build. Ship.",
  /** The two big lines below the front page. */
  statement: [
    ["Electrical Engineer", "by education."],
    ["Software Engineer", "by passion."],
  ],
  title: "Allwin R | Backend, Full-Stack and Embedded Engineer",
  description:
    "Final-year EEE student at PSG Institute of Technology and Applied Research, building scalable backends, real-time platforms and embedded firmware — bridging hardware and software.",
  email: "allwinranjithkumar@gmail.com",
  location: "Coimbatore, India",

  /** Leave a link empty ("") to hide its button. */
  github: "https://github.com/Allwinranjithkumar",
  linkedin: "https://www.linkedin.com/in/allwin-ranjithkumar-2a5871289/",

  /** On Vercel the address is picked up by itself. Set NEXT_PUBLIC_SITE_URL for a custom domain. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

/** The big name in the footer: each letter with its place in a 1200 by 210 drawing, at font size 250. */
export const wordmark: [string, number][] = [
  ["A", 10],
  ["L", 195],
  ["L", 334],
  ["W", 455],
  ["I", 715],
  ["N", 789],
  ["R", 1023],
];

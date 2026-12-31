export interface SkillGroup {
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "App & Web",
    skills: [
      "React",
      "React Native",
      "Next.js",
      "Android",
      "Capacitor",
      "Tailwind",
      "Vite",
      "React Router",
      "React Query",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express",
      "FastAPI",
      "PostgreSQL",
      "MongoDB",
      "Prisma",
      "Supabase",
      "Firebase",
      "JWT / Auth",
    ],
  },
  {
    title: "Languages",
    skills: ["C", "C++", "Python", "JavaScript", "TypeScript", "SQL", "HTML", "CSS"],
  },
  {
    title: "Cloud & Tools",
    skills: ["Docker", "AWS", "Vercel", "Railway", "Git", "GitHub", "Vitest", "pytest"],
  },
  {
    title: "Hardware & Embedded",
    skills: ["KiCad", "Embedded C", "Zynq-7000 / Vivado", "MATLAB / Simulink", "Ansys TwinBuilder"],
  },
];

const [app, backend, languages, tools, hardware] = skillGroups.map(({ skills }) => skills);

/** The two marquee rows. */
export const marqueeRows: [string[], string[]] = [
  [...app, ...languages],
  [...backend, ...tools, ...hardware],
];

export interface ExperienceItem {
  role: string;
  org: string;
  /** Leave it out to show no date. */
  period?: string;
  kind: "work" | "award" | "education";
  points: [string, string];
}

export const experience: ExperienceItem[] = [
  {
    role: "Incoming Application Analyst",
    org: "Radiant Global Technology, Coimbatore",
    period: "From Feb 2027",
    kind: "work",
    points: ["Incoming Student Intern, Feb – Jun 2027.", "Incoming Application Analyst, from July 2027."],
  },
  {
    role: "Product Engineer Trainee",
    org: "Jawanexis Technologies (Internship)",
    kind: "work",
    points: [
      "Building an AI-integrated learning management system.",
      "Backend APIs and database modules for courses, auth and analytics.",
    ],
  },
  {
    role: "Technical Engineer",
    org: "Team ASTERIX, SAE India aBAJA",
    kind: "work",
    points: ["Circuit design and PCB layout in KiCad.", "Embedded firmware for the vehicle."],
  },
  {
    role: "Backend Lead",
    org: "CodeItAnywhere (4-person team)",
    kind: "work",
    points: ["Auth and role-based access.", "A sandboxed judge that runs multiple languages."],
  },
  {
    role: "Semi-finalist",
    org: "Bosch Future Mobility Challenge, Team Fusionfleet",
    period: "2025",
    kind: "award",
    points: [
      "One of two Indian teams in the international semi-finals, out of 128 teams.",
      "Lane detection and trajectory tracking for a self-driving scale car.",
    ],
  },
  {
    role: "B.E. EEE",
    org: "PSG Institute of Technology and Applied Research",
    period: "2023 – 2027",
    kind: "education",
    points: ["CGPA 8.5.", "Final-year student, graduating in 2027."],
  },
];

export interface ProjectTheme {
  bg: string;
  /** A darker shade, behind the category label */
  pill: string;
}

export interface CaseStudy {
  problem: string;
  architecture: string;
  /** Steps of the simple flow drawn until you add <slug>-architecture.png. */
  flow: string[];
  /** Empty sections are hidden on the live site and flagged in `npm run dev`. */
  role: string;
  challenges: string[];
  results: string[];
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  /** Path under /public. A colored placeholder is drawn until the file exists. */
  image: string;
  icon:
    | "code"
    | "health"
    | "learn"
    | "food"
    | "vehicle"
    | "signal"
    | "inverter"
    | "compiler"
    | "track"
    | "lane"
    | "headlight"
    | "document";
  theme: ProjectTheme;
  github?: string;
  live?: string;
  video?: string;
  /** One short proof, shown under the name on the front page. */
  proof?: string;
  caseStudy: CaseStudy;
}

const allProjects: Project[] = [
  {
    slug: "codeitanywhere",
    proof: "Used by 200+ students",
    name: "CodeItAnywhere",
    category: "Backend / EdTech",
    description: "Anti-cheat coding contest platform for PSGiTech's EEE and ICE departments, used by 200+ students. I led the backend for a four-person team, building role-based auth, contest integrity checks and a sandboxed judge for five languages.",
    stack: ["Node.js", "Express", "PostgreSQL", "Docker", "JWT", "bcrypt"],
    image: "/projects/codeitanywhere.png",
    icon: "code",
    theme: { bg: "#E8834F", pill: "#C87144" },
    live: "https://codeitanywhere.vercel.app",
    caseStudy: {
      problem: "PSGiTech's EEE and ICE departments needed a coding contest platform with anti-cheat built in, so that results reflect each student's own work.",
      architecture: "An Express API keeps users, contests, submissions and violations in PostgreSQL. The judge runs each submission in its own Docker container with no swap, a 256 MB memory limit and a time limit, and falls back to a local process on hosts without Docker.",
      flow: ["Submission", "Auth and roles", "Integrity checks", "Docker sandbox"],
      role: "I led the backend for a four-person team, covering auth, role-based access and the sandboxed multi-language judge.",
      challenges: ["Running untrusted code in Python, JavaScript, C, C++ and Java, with memory and time limits.", "Logging tab switches, copy and paste, right clicks and devtools during a contest.", "Keeping contest timing on the server, so a page reload cannot change it."],
      results: ["Used by 200+ students.", "A judge for five languages, with hidden test cases and a live leaderboard.", "An admin dashboard with problem management, Excel import and export, and AI-assisted problem drafting."],
    },
  },
  {
    slug: "pharmasynk",
    name: "PharmaSynk",
    category: "HealthTech",
    description: "Clinical decision support system for PSG IMSR that checks prescriptions for drug interactions, adverse reactions and lab conflicts, to flag risks before they reach the patient.",
    stack: ["FastAPI", "PostgreSQL", "React"],
    image: "/projects/pharmasynk.png",
    icon: "health",
    theme: { bg: "#F5F2EC", pill: "#D3D0CB" },
    github: "https://github.com/Allwinranjithkumar/pharmasynk-",
    caseStudy: {
      problem: "Looking up interactions between a patient's medicines by hand took minutes. Those risks need to be caught before the prescription reaches the patient.",
      architecture: "ETL scripts parse the DrugBank XML into PostgreSQL. A FastAPI backend checks prescriptions against it, and a React interface covers patient history, labs, care plans, prescriptions and discharge summaries.",
      flow: ["DrugBank XML", "ETL to PostgreSQL", "FastAPI checks", "Risk flags"],
      role: "I built the drug interaction checker, the REST endpoints, and the ETL pipelines for lab analysis and pharmacotherapy plans.",
      challenges: ["Turning DrugBank's large XML export into tables that are quick to query.", "Checking drug-drug, adverse reaction and drug-lab conflicts for one prescription.", "Covering prescriptions, care plans and discharge summaries in one system."],
      results: ["Drug interaction lookup cut from minutes to under 5 seconds, over 8,000 DrugBank records.", "Three hospital workflows covered: prescriptions, care plans and discharge summaries."],
    },
  },
  {
    slug: "matlab-to-embedded-c",
    proof: "386 of 386 test cases match MATLAB",
    name: "m2c: MATLAB to Embedded C",
    category: "Compilers / Embedded",
    description: "A compiler that turns a subset of MATLAB into portable C with no heap allocation, then runs the C and checks every output against MATLAB.",
    stack: ["Python", "FastAPI", "C99", "React", "TypeScript"],
    image: "/projects/matlab-to-embedded-c.png",
    icon: "compiler",
    theme: { bg: "#B9C7A8", pill: "#9FAB90" },
    github: "https://github.com/Allwinranjithkumar/m2c",
    live: "https://m2c-two.vercel.app",
    caseStudy: {
      problem: "Algorithms are often designed in MATLAB but have to run as C on small devices. Rewriting them by hand is slow, and it is hard to prove that the C still gives the same answers.",
      architecture: "A parser and type analysis feed a deterministic C generator. A separate worker process compiles the code, runs it in a sandbox and compares it with MATLAB. FastAPI serves the API, and the interface is React and TypeScript.",
      flow: ["MATLAB source", "Type analysis", "C generation", "Check against MATLAB"],
      role: "I built the conversion engine, the validation pipeline and the web interface.",
      challenges: ["Matching MATLAB's integer saturation and rounding in plain C.", "Stopping the compiler from fusing operations, which made results differ between machines.", "Rejecting unsupported MATLAB with a clear reason instead of generating wrong code."],
      results: ["An open-source tone detector converted unmodified, with all 386 test cases matching MATLAB R2023a exactly.", "Five of the seven convertible example projects fully validated, and the other two partially.", "Generated code also compiles for Cortex-M4, Cortex-M0 and RV32. It has not been run on those chips yet."],
    },
  },
  {
    slug: "team-fusionfleet",
    proof: "Semi-finalist: 1 of 2 Indian teams, out of 128",
    name: "Team Fusionfleet",
    category: "Autonomous Driving",
    description: "Self-driving software for a scale car in the Bosch Future Mobility Challenge 2025. We were one of two Indian teams in the international semi-finals, out of 128 teams.",
    stack: ["Python", "OpenCV", "YOLO", "Raspberry Pi"],
    image: "/projects/team-fusionfleet.png",
    icon: "track",
    theme: { bg: "#EE9C8A", pill: "#CD8677" },
    github: "https://github.com/Allwinranjithkumar/fusionfleet-BFMC2025",
    video: "https://www.youtube.com/watch?v=gmtWR5Jb5Xo",
    caseStudy: {
      problem: "The Bosch Future Mobility Challenge asks teams to make a scale car drive itself around a track, with lanes, traffic signs, ramps and tunnels.",
      architecture: "Camera frames go to separate threads for lanes, objects, ramps and tunnels. Each one sends speed and steering messages to the car. YOLO detects the signs, and a motion sensor picks up inclines.",
      flow: ["Camera", "Lane and sign detection", "Steering and speed", "Vehicle"],
      role: "I worked on real-time lane detection and trajectory tracking.",
      challenges: ["Bright ambient light, which made lane edges hard to detect.", "Following curved lanes, solved with a bird's-eye view of the road.", "Keeping the vision pipeline stable under real driving conditions."],
      results: ["International semi-finalist, one of two Indian teams out of 128 worldwide.", "Lane following on straight and curved track, traffic sign detection, and ramp and tunnel handling."],
    },
  },
  {
    slug: "ai-integrated-lms",
    proof: "Built during my internship",
    name: "AI-Integrated LMS",
    category: "EdTech",
    description: "Learning management system built during my internship, with separate student and teacher workspaces, secure auth and AI-assisted features.",
    stack: ["Node.js", "Express", "Prisma", "PostgreSQL", "React"],
    image: "/projects/ai-integrated-lms.png",
    icon: "learn",
    theme: { bg: "#D9A9D3", pill: "#BB91B5" },
    github: "https://github.com/Allwinranjithkumar/lms",
    live: "https://lms-one-bay-33.vercel.app",
    caseStudy: {
      problem: "The goal was one learning management system that brings course management, secure auth and AI-assisted features together.",
      architecture: "A React interface talks to an Express API. Prisma manages the PostgreSQL schema and migrations, and the AI routes call Anthropic's API from the server so the key never reaches the browser.",
      flow: ["React interface", "Secure auth", "Express API", "Prisma and PostgreSQL"],
      role: "I built it as a Product Engineer Trainee during my internship at Jawanexis Technologies.",
      challenges: ["Moving from a JSON file store to PostgreSQL without changing the responses the interface relied on.", "Serving students and teachers from one API with different dashboards."],
      results: ["Courses, assignments, grading, live classes, resources, messages and certificates in one platform.", "AI tools for teachers and a study assistant for students."],
    },
  },
  {
    slug: "mfc-ordering-app",
    name: "MFC Ordering App",
    category: "FoodTech / Mobile",
    description: "Restaurant ordering app shipped as a web app and an Android build, with live menus, order tracking and a partner portal for the kitchen and delivery team.",
    stack: ["React", "TypeScript", "Vite", "Supabase", "Capacitor"],
    image: "/projects/mfc-ordering-app.png",
    icon: "food",
    theme: { bg: "#E8C545", pill: "#C8A93B" },
    github: "https://github.com/Allwinranjithkumar/MODERN-BAKERY",
    caseStudy: {
      problem: "Restaurant customers needed to see a live menu, place an order and track it, on the web or on Android. Staff needed the same orders in the kitchen and on delivery.",
      architecture: "The app is built with React, TypeScript and Vite on top of Supabase, with row-level security on the tables. A database trigger broadcasts status changes to the tracking page, and Capacitor packages the app for Android.",
      flow: ["Customer app", "Supabase order", "Kitchen and delivery", "Order tracking"],
      role: "I built the customer app, the partner portal and the Supabase schema.",
      challenges: ["Shipping both a web app and an Android build.", "Creating an order and its items in one database function, so an order is never half saved.", "Keeping customers' orders private while still showing live status."],
      results: ["Shipped as a web app and an Android build.", "Live menus and order tracking, with a 4-digit code to confirm each delivery.", "A partner portal with a kitchen display, delivery dispatch, menu management and sales reports."],
    },
  },
  {
    slug: "asterix-vehicle-electronics",
    name: "ASTERIX Vehicle Electronics",
    category: "Automotive / Embedded",
    description:
      "Control, steering and safety electronics for an SAE BAJA vehicle, from PCB design to embedded firmware.",
    stack: ["KiCad", "Embedded C", "Sensors"],
    image: "/projects/asterix-vehicle-electronics.png",
    icon: "vehicle",
    theme: { bg: "#D2B3A2", pill: "#B59A8B" },
    caseStudy: {
      problem: "An SAE BAJA vehicle needs electronics for control, steering and safety.",
      architecture:
        "Sensors feed custom boards designed in KiCad, which run firmware written in Embedded C.",
      flow: ["Sensors", "KiCad PCB", "Embedded C", "Control and safety"],
      role: "I was a Technical Engineer on Team ASTERIX for SAE India aBAJA, working on circuit design, PCB layout and embedded firmware.",
      challenges: [
        "Covering control, steering and safety on one vehicle.",
        "Taking the electronics from circuit design through PCB layout to firmware.",
      ],
      results: ["Control, steering and safety electronics, from PCB design to embedded firmware."],
    },
  },
  {
    slug: "abaja-lane-keep-assist",
    name: "aBAJA Lane Keep Assist",
    category: "Computer Vision / Automotive",
    description: "Lane tracking for an autonomous BAJA vehicle, using classical computer vision to measure where the vehicle sits in its lane.",
    stack: ["Python", "OpenCV", "NumPy"],
    image: "/projects/abaja-lane-keep-assist.png",
    icon: "lane",
    theme: { bg: "#C9B8E6", pill: "#AD9EC6" },
    github: "https://github.com/Allwinranjithkumar/lka_abaja",
    caseStudy: {
      problem: "An autonomous BAJA vehicle has to know where its lane is, even when the lines are dashed, faded or missing on one side.",
      architecture: "Each frame is cleaned up, warped to a bird's-eye view and searched for lane lines. A curve is fitted to each line, checked for a sensible lane width and smoothed over time. The result is the vehicle's offset, heading and the road's curvature.",
      flow: ["Camera frame", "Bird's-eye view", "Lane fitting", "Offset and heading"],
      role: "I built the Lane Keep Assist system for the team's autonomous BAJA vehicle.",
      challenges: ["Handling changing light without a trained model.", "Rebuilding a missing line from the known lane width.", "Rejecting false lines before they reach the output."],
      results: ["The team ranked 13th in India at SAE India's autonomous BAJA.", "A tracker that outputs offset, heading and curvature, ready for a steering controller."],
    },
  },
  {
    slug: "adaptive-matrix-headlight",
    name: "Adaptive Matrix Headlight",
    category: "Embedded / Computer Vision",
    description: "Headlight prototype that spots oncoming vehicles with a camera and dims only the part of the beam that would dazzle them.",
    stack: ["Python", "YOLOv8", "OpenCV", "STM32"],
    image: "/projects/adaptive-matrix-headlight.png",
    icon: "headlight",
    theme: { bg: "#F0B66B", pill: "#CE9D5C" },
    github: "https://github.com/Allwinranjithkumar/automatic-led-dimming",
    caseStudy: {
      problem: "High beams help the driver but dazzle everyone else. Dimming only the part of the beam that faces another vehicle keeps the rest of the road lit.",
      architecture: "A Python program detects vehicles with YOLOv8 and bright lights with OpenCV, then maps them to a left, center or right zone. It sends each zone's state over serial to an STM32, which drives a 3 × 3 LED matrix.",
      flow: ["Camera", "YOLOv8 detection", "Serial commands", "STM32 LED matrix"],
      role: "",
      challenges: ["Reacting to both vehicles and glare from bright lights.", "Driving nine LEDs from six pins by scanning the matrix quickly.", "Sending commands only when a zone changes, to keep the serial link clear."],
      results: ["A prototype that dims the left, center and right zones independently."],
    },
  },
  {
    slug: "docsync",
    name: "DocSync",
    category: "AI / Research Tools",
    description: "Research paper summarizer that reads several PDFs together and cites the paper, section and page behind each statement.",
    stack: ["Python", "ChromaDB", "PyMuPDF", "FastAPI"],
    image: "/projects/docsync.png",
    icon: "document",
    theme: { bg: "#DCD3C4", pill: "#BDB5A9" },
    github: "https://github.com/Allwinranjithkumar/docsync",
    caseStudy: {
      problem: "AI summaries of research papers are hard to trust when you can't see where each statement came from.",
      architecture: "PDFs are split by section with their page numbers and stored in ChromaDB. Evidence is retrieved from every paper before ranking, a language model writes the summary, and a final step checks each citation against the retrieved text.",
      flow: ["PDF papers", "ChromaDB index", "Cited summary", "Citation check"],
      role: "",
      challenges: ["Stopping one paper from dominating the summary.", "Catching statements with no citation, or with one that can't be traced."],
      results: ["Five-section summaries with inline citations, plus a citation review file.", "Statements without support are flagged for review instead of being given a made-up source."],
    },
  },
  {
    slug: "zynq-7000-power-quality-analyzer",
    name: "Zynq-7000 Power Quality Analyzer",
    category: "FPGA / Research",
    description: "Signal acquisition through the Zynq XADC with harmonic and THD analysis in MATLAB.",
    stack: ["Vivado", "Zynq-7000", "XADC", "MATLAB"],
    image: "/projects/zynq-7000-power-quality-analyzer.png",
    icon: "signal",
    theme: { bg: "#E3A878", pill: "#C39067" },
    caseStudy: {
      problem:
        "Judging power quality means capturing the signal first, then measuring its harmonics and total harmonic distortion (THD).",
      architecture:
        "The XADC on the Zynq-7000 acquires the signal, using a design built in Vivado. MATLAB then handles the harmonic and THD analysis.",
      flow: ["Input signal", "Zynq XADC", "MATLAB", "Harmonics and THD"],
      role: "",
      challenges: [
        "Acquiring the signal through the on-chip XADC.",
        "Moving from raw samples to harmonic and THD analysis.",
      ],
      results: ["Signal acquisition on the Zynq-7000, with harmonic and THD analysis in MATLAB."],
    },
  },
  {
    slug: "multilevel-inverter-research",
    name: "Multilevel Inverter Research",
    category: "Research",
    description:
      "IEEE-style simulation studies of neutral-point-clamped multilevel inverters driving BLDC motors.",
    stack: ["MATLAB", "Simulink"],
    image: "/projects/multilevel-inverter-research.png",
    icon: "inverter",
    theme: { bg: "#F1DFA0", pill: "#CFC08A" },
    caseStudy: {
      problem:
        "The studies look at how neutral-point-clamped multilevel inverters behave when they drive BLDC motors.",
      architecture: "The inverter and motor are modelled and simulated in MATLAB and Simulink.",
      flow: ["DC supply", "NPC inverter", "BLDC motor", "Simulation study"],
      role: "",
      challenges: ["Modelling a neutral-point-clamped multilevel inverter together with a BLDC motor."],
      results: ["Simulation studies written up in IEEE style."],
    },
  },
  {
    slug: "outpass",
    proof: "Runs on Android and the web",
    name: "Outpass",
    category: "Mobile / Full-Stack",
    description: "Mobile-first companion app for my college's hostel leave portal. It makes applying for leave and tracking each approval quick on a phone or a laptop.",
    stack: ["React", "TypeScript", "Express", "Capacitor", "Tailwind"],
    image: "/projects/outpass.png",
    icon: "document",
    theme: { bg: "#8FB8C9", pill: "#7A9DAB" },
    // No GitHub link yet.
    caseStudy: {
      problem: "Hostel students apply for leave on a web portal, then keep checking whether a parent and the warden have approved it. That is slow on a phone.",
      architecture: "A React app shares its types and validation rules with a small Express backend. All portal logic sits behind one adapter with a mock and a live version, so the whole app runs on sample data without touching the real portal. Capacitor packages it for Android.",
      flow: ["Leave form", "Shared validation", "Portal adapter", "Approval tracking"],
      role: "I built the app, the portal adapter and the Android version.",
      challenges: ["Keeping everything specific to the portal behind one interface.", "Checking for updates politely, with at least five minutes between checks.", "Using the same leave rules in the app and on the server."],
      results: ["Apply for leave, cancel it and follow each approval step in one place.", "Saved presets for the kinds of leave used most.", "A notification when the status of a leave changes."],
    },
  },
];

/** The projects on the site, in this order. The section links to GitHub for the rest. */
const mainProjects = [
  "codeitanywhere",
  "team-fusionfleet",
  "ai-integrated-lms",
  "outpass",
  "matlab-to-embedded-c",
];

export const projects = mainProjects.map((slug) => allProjects.find((p) => p.slug === slug)!);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const getNextProject = (slug: string) =>
  projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];

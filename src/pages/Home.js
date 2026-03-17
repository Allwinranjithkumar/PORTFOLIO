import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import {
  FiGithub, FiExternalLink, FiStar, FiGitBranch, FiArrowRight,
} from "react-icons/fi";
import { HiCode, HiDatabase, HiLightningBolt, HiDeviceMobile } from "react-icons/hi";
import { useTheme } from "../context/ThemeContext";
import { useGitHubProfile, useGitHubRepos } from "../hooks/useGitHub";

/* ---------- helpers ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = { show: { transition: { staggerChildren: 0.12 } } };

const LANG_COLORS = {
  JavaScript: "#f7df1e", TypeScript: "#3178c6", Python: "#3572a5",
  Java: "#b07219", CSS: "#563d7c", HTML: "#e34c26", C: "#555555",
  "C++": "#f34b7d", Go: "#00ADD8", Rust: "#dea584",
};

const skills = [
  { icon: HiCode, label: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind"] },
  { icon: HiDatabase, label: "Backend", items: ["Node.js", "Express", "PostgreSQL", "MongoDB"] },
  { icon: HiLightningBolt, label: "DevOps", items: ["Docker", "GitHub Actions", "AWS", "Linux"] },
  { icon: HiDeviceMobile, label: "Mobile", items: ["React Native", "Expo", "Android", "PWA"] },
];

/* ---------- sub-components ---------- */
function SkillCard({ icon: Icon, label, items, isDark, delay }) {
  return (
    <motion.div
      variants={fadeUp}
      transition={{ delay }}
      className={`p-6 rounded-2xl card-hover ${isDark ? "glass-dark" : "glass-light"}`}
    >
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-violet-500 flex items-center justify-center mb-4 shadow-lg shadow-primary-500/30">
        <Icon className="text-white" size={20} />
      </div>
      <h3 className={`font-semibold mb-3 ${isDark ? "text-white" : "text-slate-900"}`}>{label}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className={`text-xs px-2.5 py-1 rounded-lg font-medium ${isDark ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-600"}`}>
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function RepoCard({ repo, isDark }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4, scale: 1.01 }}
      className={`p-5 rounded-2xl flex flex-col gap-3 transition-all duration-300 ${isDark ? "glass-dark hover:border-primary-500/30" : "glass-light hover:border-primary-500/30"}`}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className={`font-semibold text-sm leading-snug ${isDark ? "text-white" : "text-slate-900"}`}>
          {repo.name}
        </h3>
        <div className="flex gap-2 shrink-0">
          <a href={repo.html_url} target="_blank" rel="noopener noreferrer"
            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${isDark ? "bg-slate-800 hover:bg-primary-500/20 text-slate-400 hover:text-primary-400" : "bg-slate-100 hover:bg-primary-50 text-slate-500 hover:text-primary-600"}`}>
            <FiGithub size={13} />
          </a>
          {repo.homepage && (
            <a href={repo.homepage} target="_blank" rel="noopener noreferrer"
              className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${isDark ? "bg-slate-800 hover:bg-primary-500/20 text-slate-400 hover:text-primary-400" : "bg-slate-100 hover:bg-primary-50 text-slate-500 hover:text-primary-600"}`}>
              <FiExternalLink size={13} />
            </a>
          )}
        </div>
      </div>
      <p className={`text-xs leading-relaxed flex-1 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
        {repo.description?.slice(0, 90)}{repo.description?.length > 90 ? "…" : ""}
      </p>
      <div className="flex items-center justify-between">
        {repo.language && (
          <span className="flex items-center gap-1.5 text-xs">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: LANG_COLORS[repo.language] || "#888" }} />
            <span className={isDark ? "text-slate-400" : "text-slate-500"}>{repo.language}</span>
          </span>
        )}
        <div className="flex gap-3">
          <span className="flex items-center gap-1 text-xs text-yellow-400"><FiStar size={11} />{repo.stargazers_count}</span>
          <span className={`flex items-center gap-1 text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}><FiGitBranch size={11} />{repo.forks_count}</span>
        </div>
      </div>
    </motion.div>
  );
}

/* ---------- page ---------- */
export default function Home() {
  const { isDark } = useTheme();
  const { data: profile } = useGitHubProfile();
  const { repos } = useGitHubRepos();
  const featured = repos.slice(0, 6);

  const skillsRef = useRef(null);
  const reposRef = useRef(null);
  const skillsInView = useInView(skillsRef, { once: true, margin: "-80px" });
  const reposInView = useInView(reposRef, { once: true, margin: "-80px" });

  return (
    <div className={`min-h-screen ${isDark ? "mesh-bg" : "mesh-bg-light"}`}>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col justify-center pt-16 overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary-500/10 blur-3xl animate-float" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-violet-500/10 blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="flex flex-col items-start gap-6 max-w-3xl"
          >
            {/* Badge */}
            <motion.div variants={fadeUp}>
              <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium border ${
                isDark ? "bg-primary-500/10 border-primary-500/30 text-primary-400" : "bg-primary-50 border-primary-200 text-primary-600"
              }`}>
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Open to opportunities
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1 variants={fadeUp} className={`text-5xl sm:text-6xl md:text-7xl font-black leading-tight tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
              Hi, I'm{" "}
              <span className="gradient-text">Allwin</span>
              <br />
              Ranjith Kumar
            </motion.h1>

            {/* Sub */}
            <motion.p variants={fadeUp} className={`text-lg md:text-xl max-w-xl leading-relaxed ${isDark ? "text-slate-400" : "text-slate-500"}`}>
              A passionate full-stack developer who loves building beautiful, performant web applications
              and exploring cutting-edge technologies.
            </motion.p>

            {/* Stats row */}
            {profile && (
              <motion.div variants={fadeUp} className="flex flex-wrap gap-6">
                {[
                  { label: "Repos", value: profile.public_repos },
                  { label: "Followers", value: profile.followers },
                  { label: "Following", value: profile.following },
                ].map(({ label, value }) => (
                  <div key={label} className="flex flex-col">
                    <span className={`text-2xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>{value}</span>
                    <span className={`text-xs ${isDark ? "text-slate-500" : "text-slate-400"}`}>{label}</span>
                  </div>
                ))}
              </motion.div>
            )}

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              <Link to="/portfolio" className="btn-glow">
                View My Work <FiArrowRight />
              </Link>
              <a
                href="https://github.com/allwinranjithkumar"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm border transition-all duration-200 ${
                  isDark
                    ? "border-slate-700 text-slate-300 hover:border-primary-500/50 hover:text-white hover:bg-primary-500/10"
                    : "border-slate-300 text-slate-700 hover:border-primary-500/50 hover:text-primary-700 hover:bg-primary-50"
                }`}
              >
                <FiGithub /> GitHub Profile
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Skills ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" ref={skillsRef}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            animate={skillsInView ? "show" : "hidden"}
            variants={stagger}
          >
            <motion.p variants={fadeUp} className={`text-sm font-semibold uppercase tracking-widest mb-2 ${isDark ? "text-primary-400" : "text-primary-600"}`}>
              What I do
            </motion.p>
            <motion.h2 variants={fadeUp} className={`section-title mb-10 ${isDark ? "text-white" : "text-slate-900"}`}>
              Skills & Expertise
            </motion.h2>
            <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {skills.map((s, i) => (
                <SkillCard key={s.label} {...s} isDark={isDark} delay={i * 0.08} />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Featured Repos ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" ref={reposRef}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            animate={reposInView ? "show" : "hidden"}
            variants={stagger}
          >
            <motion.p variants={fadeUp} className={`text-sm font-semibold uppercase tracking-widest mb-2 ${isDark ? "text-primary-400" : "text-primary-600"}`}>
              Selected work
            </motion.p>
            <div className="flex items-end justify-between mb-10">
              <motion.h2 variants={fadeUp} className={`section-title ${isDark ? "text-white" : "text-slate-900"}`}>
                Featured Projects
              </motion.h2>
              <motion.div variants={fadeUp}>
                <Link
                  to="/portfolio"
                  className={`hidden sm:flex items-center gap-2 text-sm font-medium transition-colors ${isDark ? "text-primary-400 hover:text-primary-300" : "text-primary-600 hover:text-primary-500"}`}
                >
                  View all <FiArrowRight />
                </Link>
              </motion.div>
            </div>
            <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {featured.length > 0
                ? featured.map((repo) => <RepoCard key={repo.id} repo={repo} isDark={isDark} />)
                : Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className={`h-40 rounded-2xl animate-pulse ${isDark ? "bg-slate-800" : "bg-slate-100"}`} />
                  ))}
            </motion.div>
            <motion.div variants={fadeUp} className="mt-8 flex sm:hidden">
              <Link to="/portfolio" className="btn-glow w-full justify-center">
                View All Projects <FiArrowRight />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-primary-600 via-violet-600 to-pink-600 p-10 md:p-16 text-center"
          >
            <div className="absolute inset-0 bg-[length:30px_30px] opacity-10"
              style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)" }}
            />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 relative z-10">
              Let's build something amazing
            </h2>
            <p className="text-white/80 text-lg mb-8 relative z-10 max-w-xl mx-auto">
              I'm currently open to new opportunities and exciting collaborations.
            </p>
            <Link to="/contact"
              className="relative z-10 inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-600 font-bold rounded-xl hover:bg-primary-50 transition-colors shadow-xl">
              Get In Touch <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

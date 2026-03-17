import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  FiGithub, FiLinkedin, FiMail, FiMapPin, FiBook, FiUsers, FiGitBranch
} from "react-icons/fi";
import { HiCode, HiDatabase, HiCloud, HiChip, HiDesktopComputer, HiTerminal } from "react-icons/hi";
import { SiReact, SiNodedotjs, SiPython, SiTypescript, SiDocker, SiPostgresql, SiMongodb, SiGit } from "react-icons/si";
import { useTheme } from "../context/ThemeContext";
import { useGitHubProfile } from "../hooks/useGitHub";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

const techStack = [
  { icon: SiReact, name: "React", color: "#61dafb", level: 90 },
  { icon: SiNodedotjs, name: "Node.js", color: "#68a063", level: 85 },
  { icon: SiTypescript, name: "TypeScript", color: "#3178c6", level: 80 },
  { icon: SiPython, name: "Python", color: "#3572a5", level: 78 },
  { icon: SiPostgresql, name: "PostgreSQL", color: "#336791", level: 75 },
  { icon: SiMongodb, name: "MongoDB", color: "#47a248", level: 72 },
  { icon: SiDocker, name: "Docker", color: "#2496ed", level: 70 },
  { icon: SiGit, name: "Git", color: "#f05032", level: 92 },
];

const interests = [
  { icon: HiCode, label: "Open Source" },
  { icon: HiCloud, label: "Cloud Computing" },
  { icon: HiChip, label: "AI / ML" },
  { icon: HiDatabase, label: "System Design" },
  { icon: HiDesktopComputer, label: "Web Dev" },
  { icon: HiTerminal, label: "DevOps" },
];

export default function About() {
  const { isDark } = useTheme();
  const { data: profile, loading } = useGitHubProfile();
  const statsRef = useRef(null);
  const techRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-80px" });
  const techInView = useInView(techRef, { once: true, margin: "-80px" });

  return (
    <div className={`min-h-screen pt-20 ${isDark ? "mesh-bg" : "mesh-bg-light"}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* ── Hero bio ── */}
        <motion.div initial="hidden" animate="show" variants={stagger}
          className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-20">
          {/* Avatar + info */}
          <motion.div variants={fadeUp} className={`p-8 rounded-3xl text-center ${isDark ? "glass-dark" : "glass-light"}`}>
            <div className="w-28 h-28 rounded-2xl overflow-hidden mx-auto mb-4 ring-4 ring-primary-500/30">
              {loading
                ? <div className={`w-full h-full animate-pulse ${isDark ? "bg-slate-700" : "bg-slate-200"}`} />
                : <img src={profile?.avatar_url} alt="Profile" className="w-full h-full object-cover" />
              }
            </div>
            <h2 className={`font-bold text-xl mb-1 ${isDark ? "text-white" : "text-slate-900"}`}>
              {profile?.name || "Allwin Ranjith Kumar"}
            </h2>
            <p className={`text-sm mb-4 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
              {profile?.bio || "Full-stack developer & open-source enthusiast"}
            </p>
            {profile?.location && (
              <div className={`flex items-center justify-center gap-1 text-xs mb-5 ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                <FiMapPin size={11} /> {profile.location}
              </div>
            )}
            <div className="flex justify-center gap-3">
              {[
                { icon: FiGithub, href: `https://github.com/${profile?.login || "allwinranjithkumar"}` },
                { icon: FiLinkedin, href: "https://linkedin.com/in/allwinranjithkumar" },
                { icon: FiMail, href: "mailto:allwinranjithkumar@gmail.com" },
              ].map(({ icon: Icon, href }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                  className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${isDark ? "bg-slate-800 hover:bg-primary-500/20 text-slate-400 hover:text-primary-400" : "bg-slate-100 hover:bg-primary-50 text-slate-500 hover:text-primary-600"}`}>
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Bio text */}
          <motion.div variants={fadeUp} className="lg:col-span-2 flex flex-col justify-center">
            <p className={`text-sm font-semibold uppercase tracking-widest mb-2 ${isDark ? "text-primary-400" : "text-primary-600"}`}>
              About me
            </p>
            <h1 className={`section-title mb-6 ${isDark ? "text-white" : "text-slate-900"}`}>
              A little about <span className="gradient-text">myself</span>
            </h1>
            <div className={`space-y-4 text-base leading-relaxed ${isDark ? "text-slate-400" : "text-slate-500"}`}>
              <p>
                Hey! I'm <strong className={isDark ? "text-white" : "text-slate-900"}>Allwin Ranjith Kumar</strong>,
                a passionate full-stack developer with a love for crafting clean, efficient, and user-friendly software.
              </p>
              <p>
                I enjoy working across the entire stack — from designing pixel-perfect UIs to architecting scalable backend systems
                and optimizing database queries. When I'm not coding, you'll find me exploring new technologies,
                contributing to open-source projects, or reading about system design.
              </p>
              <p>
                I believe great software is at the intersection of elegant code and exceptional user experience.
              </p>
            </div>

            {/* Interests */}
            <div className="flex flex-wrap gap-2 mt-6">
              {interests.map(({ icon: Icon, label }) => (
                <span key={label} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium ${
                  isDark ? "bg-slate-800 text-slate-300 border border-slate-700" : "bg-slate-100 text-slate-600 border border-slate-200"
                }`}>
                  <Icon size={12} className="text-primary-400" /> {label}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* ── GitHub Stats ── */}
        <section className="mb-20" ref={statsRef}>
          <motion.div initial="hidden" animate={statsInView ? "show" : "hidden"} variants={stagger}>
            <motion.p variants={fadeUp} className={`text-sm font-semibold uppercase tracking-widest mb-2 ${isDark ? "text-primary-400" : "text-primary-600"}`}>
              GitHub Stats
            </motion.p>
            <motion.h2 variants={fadeUp} className={`section-title mb-8 ${isDark ? "text-white" : "text-slate-900"}`}>
              By the numbers
            </motion.h2>

            <motion.div variants={stagger} className="grid grid-cols-2 sm:grid-cols-4 gap-5">
              {[
                { label: "Public Repos", value: profile?.public_repos, icon: FiBook },
                { label: "Followers", value: profile?.followers, icon: FiUsers },
                { label: "Following", value: profile?.following, icon: FiUsers },
                { label: "Gists", value: profile?.public_gists, icon: FiGitBranch },
              ].map(({ label, value, icon: Icon }) => (
                <motion.div key={label} variants={fadeUp}
                  className={`p-6 rounded-2xl text-center card-hover ${isDark ? "glass-dark" : "glass-light"}`}>
                  <Icon className={`mx-auto mb-2 ${isDark ? "text-primary-400" : "text-primary-600"}`} size={20} />
                  <div className={`text-3xl font-black mb-1 ${isDark ? "text-white" : "text-slate-900"}`}>
                    {loading ? "—" : value ?? 0}
                  </div>
                  <div className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>{label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* GitHub contribution image */}
            <motion.div variants={fadeUp} className={`mt-6 p-6 rounded-2xl overflow-hidden ${isDark ? "glass-dark" : "glass-light"}`}>
              <h3 className={`text-sm font-semibold mb-4 ${isDark ? "text-slate-300" : "text-slate-700"}`}>Contribution Graph</h3>
              <img
                src={`https://ghchart.rshah.org/5c7cfa/allwinranjithkumar`}
                alt="GitHub contribution graph"
                className="w-full rounded-lg"
                style={{ filter: isDark ? "invert(0)" : "invert(0.9) hue-rotate(180deg)" }}
              />
            </motion.div>
          </motion.div>
        </section>

        {/* ── Tech Stack ── */}
        <section ref={techRef}>
          <motion.div initial="hidden" animate={techInView ? "show" : "hidden"} variants={stagger}>
            <motion.p variants={fadeUp} className={`text-sm font-semibold uppercase tracking-widest mb-2 ${isDark ? "text-primary-400" : "text-primary-600"}`}>
              Technologies
            </motion.p>
            <motion.h2 variants={fadeUp} className={`section-title mb-8 ${isDark ? "text-white" : "text-slate-900"}`}>
              Tech Stack
            </motion.h2>
            <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {techStack.map(({ icon: Icon, name, color, level }) => (
                <motion.div key={name} variants={fadeUp}
                  className={`p-4 rounded-2xl ${isDark ? "glass-dark" : "glass-light"}`}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}20` }}>
                      <Icon style={{ color }} size={18} />
                    </div>
                    <span className={`text-sm font-medium ${isDark ? "text-white" : "text-slate-900"}`}>{name}</span>
                    <span className={`ml-auto text-xs font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`}>{level}%</span>
                  </div>
                  <div className={`h-1.5 rounded-full overflow-hidden ${isDark ? "bg-slate-800" : "bg-slate-100"}`}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={techInView ? { width: `${level}%` } : { width: 0 }}
                      transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${color}, ${color}99)` }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}

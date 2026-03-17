import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiGithub, FiExternalLink, FiStar, FiGitBranch, FiCode, FiSearch } from "react-icons/fi";
import { useTheme } from "../context/ThemeContext";
import { useGitHubRepos } from "../hooks/useGitHub";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};
const stagger = { show: { transition: { staggerChildren: 0.08 } } };

const LANG_COLORS = {
  JavaScript: "#f7df1e", TypeScript: "#3178c6", Python: "#3572a5",
  Java: "#b07219", CSS: "#563d7c", HTML: "#e34c26", C: "#555555",
  "C++": "#f34b7d", Go: "#00ADD8", Rust: "#dea584",
};

export default function Portfolio() {
  const { isDark } = useTheme();
  const { repos, loading } = useGitHubRepos();
  const [search, setSearch] = useState("");
  const [activeLang, setActiveLang] = useState("All");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  // Compute unique languages
  const languages = ["All", ...Array.from(new Set(repos.map((r) => r.language).filter(Boolean)))];

  const filtered = repos.filter((r) => {
    const matchLang = activeLang === "All" || r.language === activeLang;
    const matchSearch =
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      (r.description || "").toLowerCase().includes(search.toLowerCase());
    return matchLang && matchSearch;
  });

  return (
    <div className={`min-h-screen pt-20 ${isDark ? "mesh-bg" : "mesh-bg-light"}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* Header */}
        <motion.div initial="hidden" animate="show" variants={stagger} className="mb-12">
          <motion.p variants={fadeUp} className={`text-sm font-semibold uppercase tracking-widest mb-2 ${isDark ? "text-primary-400" : "text-primary-600"}`}>
            My Work
          </motion.p>
          <motion.h1 variants={fadeUp} className={`section-title mb-4 ${isDark ? "text-white" : "text-slate-900"}`}>
            Portfolio
          </motion.h1>
          <motion.p variants={fadeUp} className={`max-w-xl text-base ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            All public repositories from my GitHub — {repos.length} projects and counting.
          </motion.p>
        </motion.div>

        {/* Search + filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 mb-8"
        >
          <div className={`relative flex-1 rounded-xl border ${isDark ? "border-slate-700 bg-slate-800/60" : "border-slate-200 bg-white"}`}>
            <FiSearch className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${isDark ? "text-slate-500" : "text-slate-400"}`} size={16} />
            <input
              type="text"
              placeholder="Search projects…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`w-full bg-transparent pl-10 pr-4 py-3 text-sm outline-none rounded-xl ${isDark ? "text-white placeholder-slate-500" : "text-slate-900 placeholder-slate-400"}`}
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {languages.slice(0, 6).map((lang) => (
              <button
                key={lang}
                onClick={() => setActiveLang(lang)}
                className={`px-3 py-2 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 ${
                  activeLang === lang
                    ? "bg-primary-500 text-white shadow-lg shadow-primary-500/30"
                    : isDark
                    ? "bg-slate-800 text-slate-300 hover:bg-slate-700"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {LANG_COLORS[lang] && (
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: LANG_COLORS[lang] }} />
                )}
                {lang}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        <motion.div ref={ref} initial="hidden" animate={inView ? "show" : "hidden"} variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {loading
            ? Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className={`h-44 rounded-2xl animate-pulse ${isDark ? "bg-slate-800" : "bg-slate-100"}`} />
              ))
            : filtered.map((repo) => (
                <motion.div
                  key={repo.id}
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                  className={`p-5 rounded-2xl flex flex-col gap-3 transition-all duration-300 ${isDark ? "glass-dark hover:border-primary-500/30" : "glass-light hover:border-primary-500/30"}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <FiCode className={isDark ? "text-primary-400" : "text-primary-600"} size={15} />
                      <h3 className={`font-semibold text-sm ${isDark ? "text-white" : "text-slate-900"}`}>
                        {repo.name}
                      </h3>
                    </div>
                    <div className="flex gap-1.5 shrink-0">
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
                    {repo.description?.slice(0, 100)}{repo.description?.length > 100 ? "…" : ""}
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-white/5">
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
              ))}
        </motion.div>

        {!loading && filtered.length === 0 && (
          <div className={`text-center py-20 ${isDark ? "text-slate-500" : "text-slate-400"}`}>
            No projects match your search.
          </div>
        )}
      </div>
    </div>
  );
}

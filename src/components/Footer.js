import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiGithub, FiLinkedin, FiTwitter, FiMail, FiHeart,
} from "react-icons/fi";
import { useTheme } from "../context/ThemeContext";

const socials = [
  { icon: FiGithub, href: "https://github.com/allwinranjithkumar", label: "GitHub" },
  { icon: FiLinkedin, href: "https://linkedin.com/in/allwinranjithkumar", label: "LinkedIn" },
  { icon: FiTwitter, href: "https://twitter.com/allwinranjithkumar", label: "Twitter" },
  { icon: FiMail, href: "mailto:allwinranjithkumar@gmail.com", label: "Email" },
];

const links = [
  { label: "Home", path: "/" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export default function Footer() {
  const { isDark } = useTheme();
  return (
    <footer className={`border-t ${isDark ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-white"}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-violet-500 flex items-center justify-center text-white font-bold text-sm">
                AR
              </div>
              <span className={`font-bold text-lg ${isDark ? "text-white" : "text-slate-900"}`}>
                Allwin Ranjith Kumar
              </span>
            </div>
            <p className={`text-sm leading-relaxed ${isDark ? "text-slate-400" : "text-slate-500"}`}>
              Full-stack developer & open-source enthusiast building cool things on the internet.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-wider mb-4 ${isDark ? "text-slate-300" : "text-slate-700"}`}>
              Navigation
            </h4>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l.path}>
                  <Link
                    to={l.path}
                    className={`text-sm transition-colors ${isDark ? "text-slate-400 hover:text-primary-400" : "text-slate-500 hover:text-primary-600"}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-wider mb-4 ${isDark ? "text-slate-300" : "text-slate-700"}`}>
              Connect
            </h4>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                    isDark
                      ? "bg-slate-800 hover:bg-primary-500/20 text-slate-400 hover:text-primary-400"
                      : "bg-slate-100 hover:bg-primary-50 text-slate-500 hover:text-primary-600"
                  }`}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className={`mt-10 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-2 text-xs ${isDark ? "border-slate-800 text-slate-500" : "border-slate-200 text-slate-400"}`}>
          <span>© 2026 Allwin Ranjith Kumar. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Made with <FiHeart className="text-pink-500" size={12} /> and React
          </span>
        </div>
      </div>
    </footer>
  );
}

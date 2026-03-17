import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FiGithub, FiLinkedin, FiTwitter, FiMail, FiSend, FiCheckCircle,
} from "react-icons/fi";
import { useTheme } from "../context/ThemeContext";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

const socials = [
  { icon: FiGithub, label: "GitHub", href: "https://github.com/allwinranjithkumar", sub: "@allwinranjithkumar" },
  { icon: FiLinkedin, label: "LinkedIn", href: "https://linkedin.com/in/allwinranjithkumar", sub: "/in/allwinranjithkumar" },
  { icon: FiTwitter, label: "Twitter", href: "https://twitter.com/allwinranjithkumar", sub: "@allwinranjithkumar" },
  { icon: FiMail, label: "Email", href: "mailto:allwinranjithkumar@gmail.com", sub: "allwinranjithkumar@gmail.com" },
];

export default function Contact() {
  const { isDark } = useTheme();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate a send (replace with your backend / EmailJS / Formspree)
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  const inputClass = `w-full px-4 py-3 rounded-xl text-sm outline-none border transition-all focus:ring-2 focus:ring-primary-500/40 ${
    isDark
      ? "bg-slate-800/80 border-slate-700 text-white placeholder-slate-500 focus:border-primary-500"
      : "bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-primary-500"
  }`;

  return (
    <div className={`min-h-screen pt-20 ${isDark ? "mesh-bg" : "mesh-bg-light"}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* Header */}
        <motion.div initial="hidden" animate="show" variants={stagger} className="mb-12">
          <motion.p variants={fadeUp} className={`text-sm font-semibold uppercase tracking-widest mb-2 ${isDark ? "text-primary-400" : "text-primary-600"}`}>
            Get in touch
          </motion.p>
          <motion.h1 variants={fadeUp} className={`section-title mb-4 ${isDark ? "text-white" : "text-slate-900"}`}>
            Contact Me
          </motion.h1>
          <motion.p variants={fadeUp} className={`max-w-xl text-base ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            Have a project in mind, a question, or just want to say hi? I'd love to hear from you.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* ── Form ── */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
            {submitted ? (
              <div className={`p-10 rounded-3xl flex flex-col items-center justify-center text-center h-full ${isDark ? "glass-dark" : "glass-light"}`}>
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }}>
                  <FiCheckCircle className="text-green-400" size={56} />
                </motion.div>
                <h3 className={`text-xl font-bold mt-4 mb-2 ${isDark ? "text-white" : "text-slate-900"}`}>
                  Message sent!
                </h3>
                <p className={isDark ? "text-slate-400" : "text-slate-500"}>
                  Thanks for reaching out. I'll get back to you soon.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: "", email: "", message: "" }); }}
                  className="mt-6 btn-glow text-sm"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className={`p-8 rounded-3xl flex flex-col gap-5 ${isDark ? "glass-dark" : "glass-light"}`}
              >
                <div>
                  <label className={`block text-xs font-semibold mb-2 ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-semibold mb-2 ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-semibold mb-2 ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or idea…"
                    required
                    rows={6}
                    className={`${inputClass} resize-none`}
                  />
                </div>
                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.97 }}
                  disabled={loading}
                  className="btn-glow justify-center disabled:opacity-60"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Sending…
                    </span>
                  ) : (
                    <><FiSend /> Send Message</>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* ── Socials ── */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="flex flex-col gap-4"
          >
            {socials.map(({ icon: Icon, label, href, sub }, i) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                variants={fadeUp}
                whileHover={{ x: 6 }}
                className={`flex items-center gap-4 p-5 rounded-2xl transition-all duration-200 ${isDark ? "glass-dark hover:border-primary-500/40" : "glass-light hover:border-primary-500/40"}`}
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-violet-500 flex items-center justify-center text-white shadow-lg shadow-primary-500/30 shrink-0">
                  <Icon size={20} />
                </div>
                <div>
                  <div className={`font-semibold text-sm ${isDark ? "text-white" : "text-slate-900"}`}>{label}</div>
                  <div className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>{sub}</div>
                </div>
              </motion.a>
            ))}

            {/* Availability card */}
            <motion.div
              variants={fadeUp}
              className="mt-2 p-6 rounded-2xl bg-gradient-to-br from-primary-500/20 to-violet-500/20 border border-primary-500/30"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                <span className={`text-sm font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>
                  Available for work
                </span>
              </div>
              <p className={`text-xs leading-relaxed ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                I'm currently open to full-time roles, freelance projects, and open-source collaborations.
                Response time is usually within 24 hours.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

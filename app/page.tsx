"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import Tilt from "react-parallax-tilt";
import Contact from "./contact";

// High-Performance Interactive Particles Background
function ParticlesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
    }> = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const count = Math.min(Math.floor(window.innerWidth / 18), 70);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          size: Math.random() * 2 + 0.8,
          color:
            Math.random() > 0.4
              ? "rgba(59, 130, 246, 0.35)" // soft blue
              : "rgba(139, 92, 246, 0.35)", // soft purple
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw & Update
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });

      // Connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            const alpha = ((110 - dist) / 110) * 0.12;
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const scrollVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <main className="text-white relative bg-black overflow-x-hidden">
      {/* Dynamic Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* BACKGROUND DECORATIONS */}
      <div className="absolute top-[20%] left-[-10%] w-[35vw] h-[35vw] rounded-full bg-blue-900/10 blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-[50%] right-[-15%] w-[40vw] h-[40vw] rounded-full bg-purple-900/10 blur-[130px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] left-[-5%] w-[30vw] h-[30vw] rounded-full bg-indigo-900/10 blur-[110px] pointer-events-none z-0" />

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full bg-black/55 backdrop-blur-xl z-50 border-b border-white/[0.05] px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="text-2xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent tracking-widest cursor-default"
          >
            MMS.
          </motion.div>

          {/* Desktop Nav links */}
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-white transition-colors duration-200 relative group"
              >
                {link.name}
                <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-gradient-to-r from-blue-400 to-purple-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="hidden md:flex gap-4">
            <a
              href="https://github.com/muflimsubair"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/10 px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-white/5 transition flex items-center gap-1.5"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/muhammed-muflim-subair"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600/90 border border-blue-500/20 px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-blue-600 transition flex items-center gap-1.5"
            >
              LinkedIn
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center text-gray-400 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Nav Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed top-[69px] left-0 w-full bg-slate-950/95 backdrop-blur-2xl border-b border-white/10 z-40 px-6 py-6"
          >
            <div className="flex flex-col gap-4 text-gray-300 font-medium">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 hover:text-white transition"
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-white/10 my-2" />
              <div className="flex gap-4">
                <a
                  href="https://github.com/muflimsubair"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center border border-white/15 py-2 rounded-lg text-sm"
                >
                  GitHub
                </a>
                <a
                  href="https://linkedin.com/in/muhammed-muflim-subair"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-blue-600 py-2 rounded-lg text-sm"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section
        id="home"
        className="min-h-screen pt-28 flex items-center justify-center px-6 relative bg-dot-pattern"
      >
        <ParticlesBackground />
        <div className="max-w-4xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-block border border-blue-500/30 bg-blue-500/5 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-blue-400 mb-6 backdrop-blur-md"
          >
            Python Developer • AI/ML Engineer
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-7xl font-extrabold mb-6 tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent"
          >
            Muhammed Muflim Subair
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Python Developer & AI/ML Engineer who ships production systems —
            not just prototypes. Specializing in RAG & LLM systems and backend engineering at scale.
          </motion.p>

          {/* Quick Contacts */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 text-sm text-gray-500 mb-10"
          >
            <span className="flex items-center gap-1.5 hover:text-gray-300 transition-colors">
              <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              +91-85477-59498
            </span>
            <span className="flex items-center gap-1.5 hover:text-gray-300 transition-colors">
              <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              muhammedmuflimsubair@gmail.com
            </span>
            <span className="flex items-center gap-1.5 hover:text-gray-300 transition-colors">
              <svg className="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              Bangalore, India
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <a
              href="#projects"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg shadow-blue-500/20 hover:opacity-95 transition"
            >
              Explore My Projects
            </a>
            <a
              href="#experience"
              className="border border-white/10 bg-white/5 backdrop-blur-md px-8 py-3 rounded-xl font-semibold hover:bg-white/10 transition"
            >
              Work Experience
            </a>
          </motion.div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <motion.section
        id="about"
        className="min-h-screen py-24 flex items-center justify-center px-6 relative bg-grid-pattern border-t border-white/[0.03]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={scrollVariants}
      >
        <div className="max-w-5xl w-full">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            {/* Left Column: Summary */}
            <div className="md:col-span-7">
              <h2 className="text-sm font-semibold tracking-wider text-blue-500 uppercase mb-3">
                Overview
              </h2>
              <h3 className="text-3xl md:text-4xl font-bold mb-6">
                About Me
              </h3>
              <p className="text-gray-300 leading-relaxed mb-6">
                I am a Python Developer and AI/ML Engineer focused on turning advanced intelligence concepts into stable, deployment-ready backend architectures. My experience centers on creating highly optimized RAG pipelines, deploying custom machine learning configurations, and building reliable event-driven automations.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Whether implementing semantic search frameworks, working with vector databases like FAISS, optimizing APIs to slash error rates, or training computer vision models, I build with scale, security, and developer-friendly design in mind.
              </p>
            </div>

            {/* Right Column: Statistics / Highlights */}
            <div className="md:col-span-5 grid grid-cols-2 gap-4">
              {[
                { title: "60%", subtitle: "Client-Facing API Error Reduction" },
                { title: "82%", subtitle: "Facial Emotion CNN Validation Acc." },
                { title: "5-Stage", subtitle: "Production-Grade RAG Pipeline" },
                { title: "6 Weeks", subtitle: "DL Inference System Delivery" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="glass-panel p-6 rounded-2xl border border-white/[0.04] text-center"
                >
                  <div className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-1">
                    {stat.title}
                  </div>
                  <div className="text-xs text-gray-400 font-medium">
                    {stat.subtitle}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* EXPERIENCE SECTION */}
      <motion.section
        id="experience"
        className="py-24 px-6 relative border-t border-white/[0.03]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={scrollVariants}
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold tracking-wider text-purple-500 uppercase mb-3">
              Career History
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold">
              Work Experience
            </h3>
          </div>

          <div className="relative timeline-line pl-8 md:pl-0">
            {/* Timeline Item 1 */}
            <div className="relative md:grid md:grid-cols-2 md:gap-8 mb-12">
              <div className="absolute left-[-28px] md:left-1/2 md:translate-x-[-12px] top-1.5 w-6 h-6 rounded-full bg-blue-500 border-4 border-black z-10 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
              </div>

              {/* Left Side Content - Empty on Desktop, contains card on mobile */}
              <div className="hidden md:block text-right pr-8 pt-1">
                <span className="text-sm font-semibold text-blue-400">
                  Oct 2025 – Apr 2026
                </span>
                <h4 className="text-lg font-bold text-white mt-1">Pentagon Space</h4>
                <p className="text-sm text-gray-500">Bangalore, India • Internship</p>
              </div>

              {/* Right Side Content - Card */}
              <div className="glass-panel p-6 rounded-2xl md:pl-8">
                <div className="md:hidden mb-2">
                  <span className="text-xs font-semibold text-blue-400">
                    Oct 2025 – Apr 2026
                  </span>
                  <h4 className="text-base font-bold text-white mt-0.5">Pentagon Space</h4>
                  <p className="text-xs text-gray-500">Bangalore, India</p>
                </div>
                <h5 className="text-lg font-semibold text-white mb-3">
                  Full Stack Developer Intern
                </h5>
                <ul className="space-y-2.5 text-sm text-gray-400 list-none pl-0">
                  <li className="flex gap-2">
                    <span className="text-blue-500">▹</span>
                    <span>
                      Eliminated manual spreadsheet workflows for inventory management by shipping a custom Django REST API in a 2-week Agile sprint—deployed as the daily operational system.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500">▹</span>
                    <span>
                      Delivered 3 production-ready CRUD applications (Django, MySQL, JS) integrated into a Git CI/CD workflow with clean stakeholder sprint sign-off.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500">▹</span>
                    <span>
                      Led bug-fix cycle resolving 8 critical endpoint failures on client-facing API in &lt; 2 weeks, reducing API error rates by 60%.
                    </span>
                  </li>
                </ul>
                <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-white/5">
                  {["Django", "REST APIs", "MySQL", "JavaScript", "CI/CD", "Agile"].map((tech) => (
                    <span key={tech} className="bg-slate-900 text-slate-400 px-2 py-0.5 rounded text-xs border border-white/5">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Timeline Item 2 */}
            <div className="relative md:grid md:grid-cols-2 md:gap-8">
              <div className="absolute left-[-28px] md:left-1/2 md:translate-x-[-12px] top-1.5 w-6 h-6 rounded-full bg-purple-500 border-4 border-black z-10" />

              {/* Left Side Content - Card on Desktop */}
              <div className="glass-panel p-6 rounded-2xl md:mr-8 md:text-right md:order-1 order-2">
                <div className="md:hidden mb-2">
                  <span className="text-xs font-semibold text-purple-400">
                    May 2024 – Jun 2024
                  </span>
                  <h4 className="text-base font-bold text-white mt-0.5">Maxlore Innovations</h4>
                  <p className="text-xs text-gray-500">Kozhikode, India</p>
                </div>
                <h5 className="text-lg font-semibold text-white mb-3">
                  Project Intern – Deep Learning
                </h5>
                <ul className="space-y-2.5 text-sm text-gray-400 list-none pl-0 md:inline-block md:text-right">
                  <li className="flex gap-2 justify-start md:justify-end">
                    <span className="text-purple-500 order-1 md:order-2">▹</span>
                    <span className="order-2 md:order-1">
                      Trained a 7-class facial emotion recognition CNN on FER-2013 dataset (35,000+ images) using TensorFlow and OpenCV, reaching an 82% validation accuracy (vs ~65% baseline).
                    </span>
                  </li>
                  <li className="flex gap-2 justify-start md:justify-end">
                    <span className="text-purple-500 order-1 md:order-2">▹</span>
                    <span className="order-2 md:order-1">
                      Engineered a complete local ML pipeline (data preprocessing to real-time webcam inference) and collaborated with a 2-person team to deliver in 6 weeks.
                    </span>
                  </li>
                </ul>
                <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-white/5 md:justify-end">
                  {["TensorFlow", "Keras", "CNN", "OpenCV", "Python", "Data Prep"].map((tech) => (
                    <span key={tech} className="bg-slate-900 text-slate-400 px-2 py-0.5 rounded text-xs border border-white/5">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Side Content - Date/Company Info on Desktop */}
              <div className="hidden md:block pl-8 pt-1 order-2">
                <span className="text-sm font-semibold text-purple-400">
                  May 2024 – Jun 2024
                </span>
                <h4 className="text-lg font-bold text-white mt-1">Maxlore Innovations</h4>
                <p className="text-sm text-gray-500">Kozhikode, India • Internship</p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* PROJECTS SECTION */}
      <motion.section
        id="projects"
        className="py-24 px-6 relative bg-dot-pattern border-t border-white/[0.03]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={scrollVariants}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold tracking-wider text-blue-500 uppercase mb-3">
              My Works
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold">
              Key Projects
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Project 1: DocMind */}
            <Tilt
              glareEnable={true}
              glareMaxOpacity={0.12}
              glareColor="#ffffff"
              glareBorderRadius="16px"
              tiltMaxAngleX={6}
              tiltMaxAngleY={6}
            >
              <div className="glass-panel p-8 rounded-2xl border border-white/[0.04] h-full flex flex-col justify-between hover:border-blue-500/30 transition-all duration-300">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span className="bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full text-xs font-semibold text-blue-400">
                      RAG Q&A System
                    </span>
                    <a
                      href="https://github.com/muflimsubair/DocMind"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white transition"
                    >
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
                    </a>
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-3">
                    DocMind — Multi-PDF RAG System
                  </h4>
                  <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                    A production-grade, 5-stage modular RAG system facilitating highly accurate semantic retrieval over multiple PDF files with citation source links.
                  </p>
                  <ul className="space-y-2 text-xs text-gray-400 mb-8 list-none pl-0">
                    <li className="flex gap-2">
                      <span className="text-blue-500">✔</span>
                      <span>5-Stage RAG: ingestion → chunking → FAISS index → CrossEncoder reranking → LLM generation.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-blue-500">✔</span>
                      <span>Added MS MARCO MiniLM CrossEncoder reranking to ensure top-tier context relevance.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-blue-500">✔</span>
                      <span>Integrated Groq API with Server-Sent Events (SSE) streaming for real-time answers.</span>
                    </li>
                  </ul>
                </div>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {["FastAPI", "FAISS", "CrossEncoder", "Groq API", "SentenceTransformers", "Next.js"].map((t) => (
                    <span key={t} className="bg-slate-900/60 border border-white/5 text-gray-400 px-2.5 py-1 rounded-md text-xs">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Tilt>

            {/* Project 2: Job Automation */}
            <Tilt
              glareEnable={true}
              glareMaxOpacity={0.12}
              glareColor="#ffffff"
              glareBorderRadius="16px"
              tiltMaxAngleX={6}
              tiltMaxAngleY={6}
            >
              <div className="glass-panel p-8 rounded-2xl border border-white/[0.04] h-full flex flex-col justify-between hover:border-purple-500/30 transition-all duration-300">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span className="bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full text-xs font-semibold text-purple-400">
                      Automation / Bot
                    </span>
                    <a
                      href="https://github.com/muflimsubair/job-automation-bot"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white transition"
                    >
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
                    </a>
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-3">
                    Automated Job Alert System
                  </h4>
                  <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                    A serverless automation pipeline utilizing custom workflow triggers to aggregate, parse, and filter Python & AI/ML jobs daily.
                  </p>
                  <ul className="space-y-2 text-xs text-gray-400 mb-8 list-none pl-0">
                    <li className="flex gap-2">
                      <span className="text-purple-500">✔</span>
                      <span>Built serverless automation running daily alerts directly on a Telegram Bot.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-purple-500">✔</span>
                      <span>Configured complex JS filtering inside n8n for zero infrastructure costs.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-purple-500">✔</span>
                      <span>Added key filters (role, location, skill terms) to eliminate spam listings.</span>
                    </li>
                  </ul>
                </div>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {["n8n Workflow", "JavaScript", "REST APIs", "Telegram Bot API", "Serverless"].map((t) => (
                    <span key={t} className="bg-slate-900/60 border border-white/5 text-gray-400 px-2.5 py-1 rounded-md text-xs">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Tilt>
          </div>
        </div>
      </motion.section>

      {/* SKILLS SECTION */}
      <motion.section
        id="skills"
        className="py-24 px-6 relative bg-grid-pattern border-t border-white/[0.03]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={scrollVariants}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold tracking-wider text-indigo-500 uppercase mb-3">
              My Toolkit
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold">
              Technical Skills
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Languages & Backend",
                color: "text-blue-400 border-blue-500/10 bg-blue-950/10",
                skills: ["Python", "FastAPI", "Django", "REST APIs", "SQL"],
              },
              {
                title: "AI / ML Engineering",
                color: "text-purple-400 border-purple-500/10 bg-purple-950/10",
                skills: [
                  "RAG Pipelines",
                  "FAISS",
                  "SentenceTransformers",
                  "CrossEncoder",
                  "LLM Integration (Groq)",
                  "TensorFlow",
                  "OpenCV",
                  "CNN",
                  "LangChain",
                ],
              },
              {
                title: "Databases & Frontend",
                color: "text-cyan-400 border-cyan-500/10 bg-cyan-950/10",
                skills: ["React", "Next.js", "JavaScript", "MySQL", "MongoDB", "SQLite"],
              },
              {
                title: "DevOps, Tools & Practices",
                color: "text-indigo-400 border-indigo-500/10 bg-indigo-950/10",
                skills: [
                  "Git & GitHub",
                  "CI/CD Pipelines",
                  "Docker (Basic)",
                  "Postman",
                  "n8n Workflow",
                  "Telegram Bot API",
                  "Agile/Scrum",
                  "unit testing (pytest)",
                  "Code Review",
                ],
              },
            ].map((category, i) => (
              <div
                key={i}
                className={`glass-panel p-6 rounded-2xl border ${category.color} flex flex-col justify-between`}
              >
                <div>
                  <h4 className="text-lg font-bold mb-4 border-b border-white/5 pb-2">
                    {category.title}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="bg-slate-900/60 text-slate-300 border border-white/5 px-2 py-1 rounded text-xs hover:text-white hover:border-white/20 transition-all cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* EDUCATION SECTION */}
      <motion.section
        id="education"
        className="py-24 px-6 relative border-t border-white/[0.03]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={scrollVariants}
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold tracking-wider text-cyan-500 uppercase mb-3">
              Qualifications
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold">
              Education
            </h3>
          </div>

          <div className="glass-panel p-8 rounded-2xl border border-white/[0.04] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <span className="text-xs font-semibold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full uppercase tracking-wider">
                Bachelor of Technology
              </span>
              <h4 className="text-2xl font-bold text-white mt-4">
                Artificial Intelligence & Machine Learning
              </h4>
              <p className="text-base text-gray-400 mt-1">
                Srinivas University, Karnataka
              </p>
              
              <div className="mt-6">
                <span className="text-xs text-gray-500 uppercase tracking-wider block mb-2 font-bold">
                  Relevant Coursework
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Machine Learning",
                    "Deep Learning",
                    "Computer Vision",
                    "Natural Language Processing (NLP)",
                    "Data Structures & Algorithms",
                  ].map((course) => (
                    <span
                      key={course}
                      className="bg-slate-900 border border-white/5 text-gray-400 px-2.5 py-1 rounded-md text-xs"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="text-left md:text-right flex-shrink-0">
              <span className="text-lg font-extrabold text-white">2021 – 2025</span>
              <p className="text-xs text-gray-500">Graduation Year</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* CONTACT SECTION */}
      <Contact />

      {/* FOOTER */}
      <footer className="py-8 text-center text-xs text-gray-600 border-t border-white/[0.02] bg-slate-950">
        <p>© {new Date().getFullYear()} Muhammed Muflim Subair. All rights reserved.</p>
        <p className="mt-1 text-[10px]">Built with React, Next.js, Tailwind v4 and Framer Motion.</p>
      </footer>
    </main>
  );
}

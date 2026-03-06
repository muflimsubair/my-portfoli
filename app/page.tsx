"use client"
import { motion } from "framer-motion";
import Contact from "./contact";

export default function Home() {
  return (
    <main className="text-white">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full bg-black/40 backdrop-blur-md z-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">

          <div className="text-xl font-bold">
            MMS
          </div>

          <div className="hidden md:flex gap-8 text-gray-300">
            <a href="#home" className="hover:text-white transition">Home</a>
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#projects" className="hover:text-white transition">Projects</a>
            <a href="#skills" className="hover:text-white transition">Skills</a>
          </div>

          <div className="flex gap-4">
            <a
              href="https://github.com/muflimsubair"
              target="_blank"
              className="border border-gray-400 px-4 py-2 rounded-lg hover:bg-white hover:text-black transition"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/muhammed-muflim-subair"
              target="_blank"
              className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              LinkedIn
            </a>
          </div>

          <a href="#contact" className="hover:text-white transition">Contact</a>

        </div>
      </nav>


      {/* HERO SECTION */}
      <section
        id="home"
        className="min-h-screen pt-24 flex items-center justify-center px-6 relative overflow-hidden bg-gradient-to-r from-purple-900 via-blue-900 to-indigo-900 bg-[length:400%_400%] animate-[gradientMove_12s_ease_infinite]"
      >

        <motion.div
          className="text-center max-w-4xl relative z-10"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >

          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-6"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            Muhammed Muflim Subair
          </motion.h1>

          <p className="text-xl md:text-2xl text-gray-200 mb-10">
            Full Stack Developer specializing in AI-driven systems,
            intelligent automation, and scalable web applications.
          </p>

          <div className="flex justify-center gap-6">
            <a
              href="#projects"
              className="bg-white text-black px-8 py-3 rounded-xl font-semibold hover:bg-gray-200 transition"
            >
              View Projects
            </a>

            <a
              href="#about"
              className="border border-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-black transition"
            >
              About Me
            </a>
          </div>

        </motion.div>
      </section>


      {/* ABOUT SECTION */}
      <motion.section
        id="about"
        className="min-h-screen flex items-center justify-center px-6 bg-black"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >

        <div className="max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About Me
          </h2>

          <p className="text-lg text-gray-400 leading-relaxed">
            I am a Full Stack Developer specializing in AI-driven systems and
            intelligent web applications. I focus on building scalable backend
            architectures integrated with machine learning models to solve
            real-world business problems.
          </p>
        </div>

      </motion.section>


      {/* PROJECTS SECTION */}
      <section id="projects" className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black px-6 py-24">

        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-4xl md:text-5xl font-bold mb-16">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            {[
              {
                title: "AI Resume Analyzer",
                desc: "AI-powered recruitment system that evaluates resume-job compatibility using NLP and identifies skill gaps.",
                tech: "Django • Python • NLP • spaCy"
              },
              {
                title: "Job Automation Bot",
                desc: "Automated workflow that fetches India-based Python & Automation jobs daily and sends them to Telegram.",
                tech: "n8n • Automation • Telegram API"
              },
              {
                title: "NumPy Student Analysis",
                desc: "Data analysis and visualization system processing CSV student performance data using NumPy.",
                tech: "Python • NumPy • Matplotlib"
              }
            ].map((project, i) => (

              <motion.div
                key={i}
                className="bg-slate-800 p-8 rounded-2xl shadow-lg text-left"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >

                <h3 className="text-2xl font-semibold mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-6">
                  {project.desc}
                </p>

                <div className="text-sm text-gray-500">
                  {project.tech}
                </div>

              </motion.div>

            ))}

          </div>
        </div>

      </section>


      {/* SKILLS SECTION */}
      <section id="skills" className="min-h-screen bg-black px-6 py-24">

        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-4xl md:text-5xl font-bold mb-16">
            Technical Skills
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 text-left">

            {[
              {
                title: "AI & Machine Learning",
                color: "text-blue-400",
                skills: ["Python", "NLP", "NumPy", "Data Analysis"]
              },
              {
                title: "Backend",
                color: "text-purple-400",
                skills: ["Django", "REST APIs", "Authentication", "Database Integration"]
              },
              {
                title: "Automation",
                color: "text-indigo-400",
                skills: ["n8n", "Workflow Design", "Telegram Bot API", "API Integration"]
              },
              {
                title: "Tools",
                color: "text-cyan-400",
                skills: ["Git & GitHub", "VS Code", "CSV Processing", "Frontend Integration"]
              }
            ].map((skill, i) => (

              <motion.div
                key={i}
                className="bg-slate-900 p-6 rounded-2xl"
                whileHover={{ scale: 1.08 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >

                <h3 className={`text-xl font-semibold mb-4 ${skill.color}`}>
                  {skill.title}
                </h3>

                <ul className="space-y-2 text-gray-400">
                  {skill.skills.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>

              </motion.div>

            ))}

          </div>
        </div>

      </section>


      <Contact />

    </main>
  );
}

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useMemo } from 'react'
import { Github, ExternalLink, Code2, Database, Monitor, Terminal, Cpu, Smartphone, MessageSquare, FileText } from 'lucide-react'

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All')

  const projects = [
    {
      title: "Qareen — OS-Level Personal Intelligence Daemon",
      description: "Local-first Linux developer intelligence daemon pairing Go event collectors (durable queues, idempotency, systemd) with a Python retrieval engine combining SQLite WAL + FTS5 keyword search and local vector embeddings. Features a revision-based human-in-the-loop proposal workflow verified by 45+ unit/API tests.",
      tech: ["Go", "Python", "SQLite WAL/FTS5", "Vector Search", "systemd"],
      github: "https://github.com/AbdullahZulfiqar2005/Qareen",
      icon: <Cpu size={20} />,
      category: "Systems & AI",
      inProgress: false
    },
    {
      title: "Twin CLI — Agentic Shell Wrapper (AUR)",
      description: "Published Go CLI on the Arch User Repository (twin-cli-git) that intercepts terminal stdout/stderr, classifies failures via a custom taxonomy and per-language parsers, and packages windowed source-file context for fast LLM-assisted debugging.",
      tech: ["Go", "Arch AUR", "CLI", "Error Parsers", "Linux"],
      github: "https://github.com/AbdullahZulfiqar2005/Twin",
      demo: "https://aur.archlinux.org/packages/twin-cli-git",
      demoLabel: "AUR PACKAGE",
      icon: <Terminal size={20} />,
      category: "Systems & AI",
      inProgress: false
    },
    {
      title: "DocSmith — AST & CPG Documentation Engine",
      description: "Multi-language automated codebase documentation engine built on Tree-sitter ASTs, Code Property Graphs (CPGs), and PageRank-ranked dependency-first traversal with token-budget fitting. Cut LLM token usage by 10x while maintaining 80% verification accuracy on CodeWikiBench.",
      tech: ["Python", "Go", "Tree-sitter", "Code Property Graphs", "PageRank"],
      icon: <FileText size={20} />,
      category: "Systems & AI",
      inProgress: false
    },
    {
      title: "FBR-DI-Software — Digital Invoicing Backend",
      description: "Production Python + MySQL backend module integrated with ERPNext to generate FBR-compliant digital invoices with automated tax calculation, transaction-safe schema validation, and reproducible PDF generation.",
      tech: ["Python", "MySQL", "ERPNext", "FBR Compliance", "PDF Engine"],
      github: "https://github.com/AbdullahZulfiqar2005/FBR-DI-Software",
      icon: <Database size={20} />,
      category: "Backend & Cloud",
      inProgress: false
    },
    {
      title: "Arch Hyprland Dotfiles",
      description: "Highly customized Arch Linux + Hyprland Wayland dynamic tiling window manager setup engineered for low-overhead systems development, keyboard-driven navigation, and daily shell productivity.",
      tech: ["Arch Linux", "Hyprland", "Wayland", "Bash", "Shell"],
      github: "https://github.com/AbdullahZulfiqar2005/Arch-Hyprland-Dot-Files",
      demo: "https://github.com/AbdullahZulfiqar2005/Arch-Hyprland-Dot-Files/blob/main/images/output.gif",
      demoLabel: "PREVIEW GIF",
      icon: <Monitor size={20} />,
      category: "Systems & AI",
      inProgress: false
    },
    {
      title: "HomeServe — Kotlin Android App",
      description: "Native Android home services booking application built with Kotlin and Jetpack Compose, featuring clean state management, interactive scheduling models, and real-time booking alerts.",
      tech: ["Kotlin", "Android SDK", "Jetpack Compose", "Figma"],
      github: "https://github.com/AbdullahZulfiqar2005/Home-Service-App",
      demo: "https://www.figma.com/make/5RGs6uwBXimyAGyManEvHq/Home-Services-Booking-App-UI?p=f&t=JetZQPh8ZT0DkUpo-0",
      demoLabel: "FIGMA DESIGN",
      icon: <Smartphone size={20} />,
      category: "Mobile & Web",
      inProgress: false
    },
    {
      title: "Global Chat Application",
      description: "Real-time global chat platform built with Node.js, Express, Socket.io, and MongoDB with indexed conversation schemas and Firebase Authentication for secure session management.",
      tech: ["Node.js", "Express", "MongoDB", "Firebase", "Socket.io"],
      github: "https://github.com/AbdullahZulfiqar2005/Chat-App",
      demo: "https://chat-app-two-plum-14.vercel.app/",
      demoLabel: "LIVE DEMO",
      icon: <MessageSquare size={20} />,
      category: "Mobile & Web",
      inProgress: false
    },
    {
      title: "Real-Time Bus Tracking System",
      description: "Live transit tracking mobile app built with Flutter, Dart, Firebase, and Google Maps API providing real-time GPS telemetry and route visibility.",
      tech: ["Flutter", "Dart", "Firebase", "Google Maps API"],
      github: "https://github.com/AbdullahZulfiqar2005/Bus-tracking-system",
      demo: "https://youtu.be/xAUz_XMPrqw",
      demoLabel: "WATCH DEMO",
      icon: <Smartphone size={20} />,
      category: "Mobile & Web",
      inProgress: false
    },
    {
      title: "Deep Learning Research Pipeline",
      description: "Experimental deep learning pipeline evaluating custom neural network architectures over structured scientific datasets with reproducible training and gradient evaluation workflows.",
      tech: ["Python", "PyTorch", "NumPy", "TensorFlow", "Pandas"],
      demo: "https://drive.google.com/drive/folders/1XaYkIP538ap_Aef-oDBrSMjOmnU98GEs",
      demoLabel: "VIEW PAPER",
      icon: <Code2 size={20} />,
      category: "Systems & AI",
      inProgress: false
    }
  ]

  const categories = useMemo(() => ["All", "Systems & AI", "Backend & Cloud", "Mobile & Web"], [])

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects
    return projects.filter(p => p.category === activeCategory)
  }, [activeCategory, projects])

  return (
    <section id="projects" className="section-padding relative border-t border-slate-200 dark:border-slate-900 bg-slate-50 dark:bg-slate-950/40 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <div className="absolute top-[20%] right-0 w-[400px] h-[400px] bg-accent-orange/[0.015] blur-[150px] pointer-events-none" />

      <div className="container-custom relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-left mb-12"
        >
          <span className="font-mono text-xs text-accent-orange font-bold uppercase tracking-widest block mb-2">// 03. COMPLETED_BUILDS</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tighter">
            Featured <span className="gradient-text-orange font-extrabold">Projects.</span>
          </h2>
          <div className="w-16 h-[2px] bg-accent-orange mt-4 rounded-full" />
        </motion.div>

        {/* Filter Categories Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap gap-2 mb-10 select-none"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-mono text-xs font-semibold py-2 px-4 rounded-xl border transition-all duration-300 ${activeCategory === cat
                  ? 'bg-accent-orange/15 border-accent-orange text-accent-orange shadow-[0_0_10px_rgba(255,110,48,0.15)]'
                  : 'bg-white dark:bg-slate-900/35 border-slate-200 dark:border-slate-900 text-slate-600 dark:text-slate-400 hover:border-slate-400 dark:hover:border-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid Deck */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.title}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="cyber-card group p-6 flex flex-col h-full"
              >
                <div className="absolute top-0 bottom-0 left-0 w-[2px] bg-accent-orange/0 group-hover:bg-accent-orange transition-all duration-300" />

                <div className="flex justify-between items-start mb-5 gap-3">
                  <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-accent-orange group-hover:shadow-[0_0_10px_rgba(255,110,48,0.2)] transition-all duration-300">
                    {project.icon}
                  </div>
                  <div className="flex gap-2">
                    {project.inProgress && (
                      <span className="font-mono text-[9px] font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 border border-amber-500/20 rounded">
                        ACTIVE_DEV
                      </span>
                    )}
                    <span className="font-mono text-[9px] font-bold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-2 py-0.5 rounded">
                      {project.category}
                    </span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-mono tracking-tight mb-2 group-hover:text-accent-orange transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[9px] font-semibold text-emerald-700 dark:text-accent-lime bg-emerald-50 dark:bg-accent-lime/10 px-2 py-0.5 border border-emerald-200/60 dark:border-accent-lime/20 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 mt-auto pt-4 border-t border-slate-200 dark:border-slate-900/60 font-mono text-xs">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-600 dark:text-slate-400 hover:text-slate-900 hover:dark:text-white flex items-center gap-1.5 group/link transition-colors duration-200"
                    >
                      <Github size={14} />
                      <span>SOURCE</span>
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent-orange hover:underline flex items-center gap-1.5 group/link transition-colors duration-200"
                    >
                      <ExternalLink size={14} className="text-accent-orange" />
                      <span>{project.demoLabel || "LIVE DEMO"}</span>
                    </a>
                  )}
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Global Catalog Link */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12 select-none"
        >
          <a
            href="https://github.com/AbdullahZulfiqar2005"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cyber flex items-center gap-2 inline-flex"
          >
            <Github size={15} />
            <span>PULL SYSTEM CATALOG (GITHUB)</span>
          </a>
        </motion.div>

      </div>
    </section>
  )
}

export default Projects

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useMemo } from 'react'
import { Github, ExternalLink, Code2, Database, Monitor, BarChart3, Stethoscope, Smartphone, MessageSquare, Globe, Gamepad2 } from 'lucide-react'

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All')

  const projects = [
    {
      title: "HomeServe",
      description: "A premium home service booking application built with Kotlin on Android. Features clean component-based layout patterns, seamless state mapping, interactive scheduling models, and real-time alerts.",
      tech: ["Kotlin", "Android SDK", "Figma", "Jetpack Compose"],
      demo: "https://www.figma.com/make/5RGs6uwBXimyAGyManEvHq/Home-Services-Booking-App-UI?p=f&t=JetZQPh8ZT0DkUpo-0",
      icon: <Smartphone size={20} />,
      category: "Mobile Development",
      inProgress: false
    },
    {
      title: "Deep Learning Research Paper",
      description: "A machine learning pipeline evaluating neural networks over structured scientific datasets, implementing high-performance matrix architectures, tensor graphs, and custom gradient calculations.",
      tech: ["Python", "PyTorch", "NumPy", "TensorFlow", "Pandas"],
      demo: "https://drive.google.com/drive/folders/1XaYkIP538ap_Aef-oDBrSMjOmnU98GEs",
      icon: <Code2 size={20} />,
      category: "Systems & Research",
      inProgress: false
    },
    {
      title: "Global Chat Application",
      description: "A real-time chat application built on Node.js and Express with MongoDB, with a schema designed around conversation history, indexing, and efficient queries. Uses Firebase authentication for secure user management.",
      tech: ["Node.js", "Express", "MongoDB", "Firebase", "Socket.io"],
      github: "https://github.com/AbdullahZulfiqar2005/Chat-App",
      demo: "https://chat-app-two-plum-14.vercel.app/",
      icon: <MessageSquare size={20} />,
      category: "Web Development",
      inProgress: false
    },
    {
      title: "Bus Tracking System",
      description: "Real-time bus tracking application built with Flutter and Firebase, featuring live location updates and route optimization.",
      tech: ["Flutter", "Firebase", "Dart", "Google Maps API"],
      github: "https://github.com/AbdullahZulfiqar2005/Bus-tracking-system",
      demo: "https://youtu.be/xAUz_XMPrqw",
      icon: <Smartphone size={20} />,
      category: "Mobile Development",
      inProgress: false
    },
    {
      title: "Arch Hyprland Dotfiles",
      description: "A highly customized Linux distribution configuration leveraging the Arch base and Hyprland dynamic tiling window manager, built for maximum keybind efficiency and daily shell productivity.",
      tech: ["Arch Linux", "Hyprland", "Bash Shell", "Wayland", "Lua"],
      github: "https://github.com/AbdullahZulfiqar2005/custom-linux",
      demo: "https://github.com/AbdullahZulfiqar2005/Arch-Hyprland-Dot-Files/blob/main/images/output.gif",
      icon: <Monitor size={20} />,
      category: "Systems & Research",
      inProgress: false
    },
    {
      title: "NADRA Database System",
      description: "A secure relational database application for handling regional citizens record systems. Optimized SQL queries, relational schemas, role-based controls, input validators, and analytical generation.",
      tech: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
      github: "https://github.com/AbdullahZulfiqar2005/NADRA-Database",
      icon: <Database size={20} />,
      category: "Web Development",
      inProgress: false
    },
    {
      title: "Data Analysis Toolchain",
      description: "A custom Python-based analytics pipeline to ingest, parse, and analyze CSV, Excel, and JSON data matrices, presenting high-fidelity plots via a clean Flask backend web application.",
      tech: ["Python", "Flask", "Pandas", "Matplotlib", "Plotly"],
      github: "https://github.com/AbdullahZulfiqar2005/data-visualization",
      demo: "https://youtu.be/G7XE-2b_-54",
      icon: <BarChart3 size={20} />,
      category: "Systems & Research",
      inProgress: false
    },
    {
      title: "MedicAI Center",
      description: "A comprehensive telemedicine application connecting patients with healthcare providers, utilizing AI models to scan diagnostics reports and generate voice-enabled clinical explanations.",
      tech: ["React", "Node.js", "MongoDB", "AI Models", "WebRTC"],
      icon: <Stethoscope size={20} />,
      category: "Web Development",
      inProgress: true
    },
    {
      title: "Google Homepage Clone",
      description: "A pixel-perfect clone of Google's homepage with responsive design and interactive search functionality.",
      tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      github: "https://github.com/AbdullahZulfiqar2005/google-clone",
      demo: "https://abdullahzulfiqar2005.github.io/Google-Clone",
      icon: <Globe size={20} />,
      category: "Mini-Project",
      inProgress: false
    },
    {
      title: "Chess Game",
      description: "Interactive chess game with move validation, game state management, and a clean user interface.",
      tech: ["HTML5", "CSS3", "JavaScript", "Game Logic"],
      github: "https://github.com/AbdullahZulfiqar2005/chess-game",
      demo: "https://abdullahzulfiqar2005.github.io/Chess",
      icon: <Gamepad2 size={20} />,
      category: "Mini-Project",
      inProgress: false
    }
  ]

  const categories = useMemo(() => ["All", "Systems & Research", "Web Development", "Mobile Development", "Mini-Project"], [])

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
              className={`font-mono text-xs font-semibold py-2 px-4 rounded-xl border transition-all duration-300 ${
                activeCategory === cat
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
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.title}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="cyber-card group p-6 flex flex-col h-full"
              >
                {/* Visual hover border overlay */}
                <div className="absolute top-0 bottom-0 left-0 w-[2px] bg-accent-orange/0 group-hover:bg-accent-orange transition-all duration-300" />
                
                {/* Project Header Icons */}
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

                {/* Info titles */}
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-mono tracking-tight mb-2 group-hover:text-accent-orange transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Tech stacks tags */}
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

                {/* Active Action Anchors */}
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
                      <span>
                        {project.title === "Deep Learning Research Paper" 
                          ? "VIEW DRIVE" 
                          : project.title === "HomeServe" 
                          ? "FIGMA DESIGN" 
                          : project.title === "Bus Tracking System" 
                          ? "WATCH DEMO" 
                          : "LIVE DEMO"}
                      </span>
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
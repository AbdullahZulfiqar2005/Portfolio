import { useState, useEffect, useMemo, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon, Menu, X, Terminal as TermIcon, Github, Linkedin, Mail, Cpu, Play, ChevronRight, ChevronDown } from 'lucide-react'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'

function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('about')
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [terminalInput, setTerminalInput] = useState('')
  const [terminalLog, setTerminalLog] = useState([
    { type: 'sys', text: 'SYSTEM INITIALIZATION SUCCESSFUL.' },
    { type: 'sys', text: 'CORE KERNEL: Abdullah Zulfiqar Portfolio OS v2.5.0-PROD' },
    { type: 'sys', text: 'STATUS: 14+ Merged OSS PRs (CNCF OpenTelemetry, OpenKruise, urunc, Haiku OS, OWASP ZAP, Keygate).' },
    { type: 'hint', text: 'Type "help" or click the micro-command buttons below to query.' }
  ])

  const terminalBottomRef = useRef(null)
  const terminalInputRef = useRef(null)

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme === 'light') {
      setDarkMode(false)
    } else {
      setDarkMode(true)
    }

    const handleOpenTerm = () => setTerminalOpen(true)
    window.addEventListener('open-terminal', handleOpenTerm)
    return () => {
      window.removeEventListener('open-terminal', handleOpenTerm)
    }
  }, [])

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [darkMode])

  const toggleDarkMode = () => setDarkMode(!darkMode)

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileMenuOpen(false)
  }

  const navItems = useMemo(
    () => [
      { id: 'about', label: '01. About' },
      { id: 'skills', label: '02. Tooling' },
      { id: 'projects', label: '03. Work' },
      { id: 'experience', label: '04. Experience' },
      { id: 'contact', label: '05. Contact' }
    ],
    []
  )

  useEffect(() => {
    const sectionIds = navItems.map((i) => i.id)
    const nodes = sectionIds.map((id) => document.getElementById(id)).filter(Boolean)

    if (nodes.length === 0) return

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))
        if (visible[0]?.target?.id) setActiveSection(visible[0].target.id)
      },
      { root: null, rootMargin: '-25% 0px -60% 0px', threshold: [0.05, 0.1, 0.2] }
    )

    nodes.forEach((n) => obs.observe(n))
    return () => obs.disconnect()
  }, [navItems])

  // Scroll terminal logs to bottom
  useEffect(() => {
    if (terminalBottomRef.current) {
      terminalBottomRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [terminalLog, terminalOpen])

  // Handle focus on terminal open
  useEffect(() => {
    if (terminalOpen && terminalInputRef.current) {
      setTimeout(() => {
        terminalInputRef.current?.focus()
      }, 300)
    }
  }, [terminalOpen])

  // Execute shell commands
  const executeCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase()
    if (!trimmed) return

    const newLog = [...terminalLog, { type: 'in', text: `abdullah@portfolio:~$ ${cmd}` }]

    switch (trimmed) {
      case 'help':
        newLog.push(
          { type: 'out', text: 'Available commands:' },
          { type: 'out', text: '  neofetch       - Display systems overview & specifications' },
          { type: 'out', text: '  list-patches   - Display CNCF, Haiku OS & OSS contributions' },
          { type: 'out', text: '  projects       - Quick summary of flagship builds' },
          { type: 'out', text: '  contact        - Display communications payload' },
          { type: 'out', text: '  clear          - Flush console buffer' }
        )
        break
      case 'neofetch':
        newLog.push({
          type: 'out',
          text: `
      /\\_/\\      abdullah@portfolio
     ( o.o )     ------------------
      > ^ <      OS: Abdullah Portfolio OS v2.5
    /|     |\\    HOST: PUCIT, Univ. of Punjab (BS CS, May 2027)
   |_|_____|_|   KERNEL: Linux (Arch Linux + Hyprland daily driver)
                 STACK: Go, Python, C++, Java, FastAPI, Kubernetes, SQLite, Neo4j
                 CNCF OSS: OpenTelemetry (4 merged), OpenKruise (#2600 merged), urunc (#1215 merged)
                 KERNEL OSS: Haiku OS Btrfs (3 merged patches) | OWASP ZAP (3) | Keygate (2)
                 FOCUS: Backend Systems, Cloud-Native Go/K8s, Linux Internals & AI Infra
`
        })
        break
      case 'list-patches':
        newLog.push(
          { type: 'out', text: 'CNCF & Cloud-Native Merged PRs (Go / Kubernetes / Compilers):' },
          { type: 'link', text: '• OpenTelemetry #2079 — share go/types universe for linkname validation', url: 'https://github.com/open-telemetry/opentelemetry-go-compile-instrumentation/pull/2079' },
          { type: 'link', text: '• OpenTelemetry #2074 — strip ignore build tags only in leading comments', url: 'https://github.com/open-telemetry/opentelemetry-go-compile-instrumentation/pull/2074' },
          { type: 'link', text: '• OpenTelemetry #2014 — honor coverage implied by -covermode in nested builds', url: 'https://github.com/open-telemetry/opentelemetry-go-compile-instrumentation/pull/2014' },
          { type: 'link', text: '• OpenTelemetry #1963 — mixed profiled/unprofiled main packages ambiguity', url: 'https://github.com/open-telemetry/opentelemetry-go-compile-instrumentation/pull/1963' },
          { type: 'link', text: '• OpenKruise #2600 — reset CloneSet ProgressDeadlineExceeded on new revision', url: 'https://github.com/openkruise/kruise/pull/2600' },
          { type: 'link', text: '• urunc #1215 — unikernel unit tests for New, subnetMaskToCIDR, createFile', url: 'https://github.com/urunc-dev/urunc/pull/1215' },
          { type: 'out', text: 'Haiku OS Kernel Patches (C++ Btrfs — review.haiku-os.org):' },
          { type: 'link', text: '• Haiku #11258 (Merged) — btrfs: implement Volume::NumFreeBlocks()', url: 'https://review.haiku-os.org/c/haiku/+/11258' },
          { type: 'link', text: '• Haiku #10309 (Merged) — btrfs: Zstd decompression for inline extents', url: 'https://review.haiku-os.org/c/haiku/+/10309' },
          { type: 'link', text: '• Haiku #10263 (Merged) — btrfs: handle unknown compression without panicking', url: 'https://review.haiku-os.org/c/haiku/+/10263' },
          { type: 'link', text: '• Haiku #13183 (Open)   — btrfs: DirectoryIterator::GetNext() full traversal', url: 'https://review.haiku-os.org/c/haiku/+/13183' }
        )
        break
      case 'projects':
        newLog.push(
          { type: 'out', text: 'Flagship Systems & Backend Builds:' },
          { type: 'out', text: '• Qareen          - OS-level local intelligence daemon (Go, Python, SQLite WAL/FTS5, Vector Search)' },
          { type: 'out', text: '• Twin CLI        - Agentic Go shell wrapper published on Arch AUR (twin-cli-git)' },
          { type: 'out', text: '• DocSmith        - Tree-sitter AST + Code Property Graph documentation engine (10x token cut)' },
          { type: 'out', text: '• FBR-DI-Software - FBR-compliant digital invoicing backend (Python, MySQL)' }
        )
        break
      case 'contact':
        newLog.push(
          { type: 'out', text: 'Communications payload route:' },
          { type: 'out', text: '• Email: abdullahzulfiqar580@gmail.com' },
          { type: 'out', text: '• GitHub: github.com/AbdullahZulfiqar2005' },
          { type: 'out', text: '• LinkedIn: linkedin.com/in/abdullah-zulfiqar-7a4240287' }
        )
        break
      case 'clear':
        setTerminalLog([])
        setTerminalInput('')
        return
      default:
        newLog.push({ type: 'out', text: `sh: command not found: ${trimmed}. Type "help" for a list of available actions.` })
    }

    setTerminalLog(newLog)
    setTerminalInput('')
  }

  const handleTerminalSubmit = (e) => {
    e.preventDefault()
    executeCommand(terminalInput)
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-500 overflow-x-hidden ${
        darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Dynamic tactile grid backdrop */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-[0.15] dark:opacity-[0.07]" />
        {/* Subtle decorative grid lines */}
        <div className="absolute left-[8%] top-0 bottom-0 w-[1px] bg-slate-200/50 dark:bg-slate-800/10 hidden md:block" />
        <div className="absolute left-[300px] top-0 bottom-0 w-[1px] bg-slate-200/50 dark:bg-slate-800/10 hidden lg:block" />
        <div className="absolute right-[8%] top-0 bottom-0 w-[1px] bg-slate-200/50 dark:bg-slate-800/10 hidden md:block" />

        {/* Dynamic gradient background glows */}
        <div className="absolute top-[-10%] left-[20%] w-[600px] h-[600px] rounded-full bg-accent-orange/[0.04] dark:bg-accent-orange/[0.03] blur-[150px] animate-pulse-slow" />
        <div className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] rounded-full bg-accent-lime/[0.03] dark:bg-accent-lime/[0.02] blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      {/* Floating Header */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
          darkMode
            ? 'bg-slate-950/80 border-slate-900/80 backdrop-blur-md'
            : 'bg-white/80 border-slate-200/80 backdrop-blur-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex items-center justify-between h-20">
          {/* Logo / Mono Specs */}
          <div className="flex items-center gap-4">
            <span className="font-mono text-sm font-bold tracking-tight bg-slate-950 dark:bg-slate-900 px-3 py-1.5 border border-slate-200 dark:border-slate-800 rounded-md text-accent-orange">
              AZ_SYS_v2.5
            </span>
            <div className="hidden sm:flex flex-col text-[10px] font-mono text-slate-500 dark:text-slate-400 leading-tight">
              <span>STATUS: ACTIVE // STACK: GO · PYTHON · C++</span>
              <span>CNCF OSS CONTRIBUTOR // LINUX SYSTEMS</span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`font-mono text-xs font-semibold tracking-wider transition-colors duration-200 hover:text-accent-orange ${
                  activeSection === item.id ? 'text-accent-orange' : 'text-slate-400'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Controls & Mob menu trigger */}
          <div className="flex items-center gap-3">
            {/* Toggle Console */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setTerminalOpen(true)}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-850 bg-slate-100/40 dark:bg-slate-900/40 text-emerald-600 dark:text-accent-lime hover:border-emerald-600/40 dark:hover:border-accent-lime/40 transition-colors duration-200 flex items-center gap-2"
              title="Activate Systems Shell"
            >
              <TermIcon size={16} />
              <span className="hidden sm:inline font-mono text-xs font-semibold">sh</span>
            </motion.button>

            {/* Dark/Light mode */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg border transition-colors duration-200 ${
                darkMode
                  ? 'border-slate-800 bg-slate-900 text-amber-400 hover:border-amber-400/30'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
              }`}
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </motion.button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg border border-slate-800 text-slate-400 hover:text-white"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-slate-900 bg-slate-950/95"
            >
              <div className="px-6 py-5 space-y-4">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`block w-full text-left font-mono text-sm py-2 transition-colors duration-200 ${
                      activeSection === item.id ? 'text-accent-orange' : 'text-slate-400'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content Layout */}
      <main className="relative z-10 pt-20">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      {/* Scroll to Top */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-6 right-6 p-3 rounded-full shadow-lg transition-colors duration-200 z-40 ${
          darkMode
            ? 'bg-slate-900 hover:bg-slate-850 text-white border border-slate-800'
            : 'bg-white hover:bg-slate-100 text-slate-800 border border-slate-200'
        }`}
      >
        <ChevronDown className="rotate-180" size={18} />
      </motion.button>

      {/* Futuristic Systems Shell Panel (Slide-up drawer) */}
      <AnimatePresence>
        {terminalOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-end justify-center">
            {/* Click outside to close */}
            <div className="absolute inset-0" onClick={() => setTerminalOpen(false)} />

            {/* Terminal Window */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-full max-w-4xl h-[500px] bg-slate-900 border-t border-x border-slate-800 rounded-t-3xl shadow-2xl flex flex-col overflow-hidden z-10 scanline"
            >
              {/* Terminal Title Bar */}
              <div className="flex items-center justify-between px-6 py-4 bg-slate-950 border-b border-slate-800 select-none">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 cursor-pointer" onClick={() => setTerminalOpen(false)} />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-400 flex items-center gap-1.5">
                    <Cpu size={12} className="text-accent-lime" />
                    abdullah@systems-pro: /usr/bin/sh
                  </span>
                </div>
                <button
                  onClick={() => setTerminalOpen(false)}
                  className="font-mono text-xs text-slate-500 hover:text-white px-2 py-1 border border-slate-800 hover:border-slate-600 rounded transition-all duration-200"
                >
                  ESC / CLOSE
                </button>
              </div>

              {/* Logs Screen */}
              <div className="flex-1 p-6 overflow-y-auto font-mono text-xs leading-relaxed space-y-3 bg-slate-900/90 text-slate-300">
                {terminalLog.map((log, idx) => {
                  if (log.type === 'sys') {
                    return (
                      <div key={idx} className="text-accent-blue font-bold flex items-center gap-2">
                        <span className="text-[10px] bg-accent-blue/15 px-1.5 py-0.5 rounded border border-accent-blue/30 text-accent-blue">SYSTEM</span>
                        <span>{log.text}</span>
                      </div>
                    )
                  }
                  if (log.type === 'hint') {
                    return (
                      <div key={idx} className="text-accent-lime/80 italic flex items-center gap-2">
                        <span>ℹ️</span>
                        <span>{log.text}</span>
                      </div>
                    )
                  }
                  if (log.type === 'in') {
                    return (
                      <div key={idx} className="text-white font-bold flex items-center gap-1">
                        <span>{log.text}</span>
                      </div>
                    )
                  }
                  if (log.type === 'link') {
                    return (
                      <div key={idx} className="pl-4 flex items-center gap-2">
                        <span className="text-accent-orange">→</span>
                        <a
                          href={log.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent-lime hover:underline flex items-center gap-1 font-semibold"
                        >
                          {log.text}
                          <ChevronRight size={12} className="mt-0.5" />
                        </a>
                      </div>
                    )
                  }
                  return (
                    <pre key={idx} className="whitespace-pre-wrap pl-4 text-slate-400 font-medium">
                      {log.text}
                    </pre>
                  )
                })}
                <div ref={terminalBottomRef} />
              </div>

              {/* Interactive Micro Command Bar */}
              <div className="px-6 py-3 bg-slate-950/80 border-t border-slate-800/80 flex items-center gap-2 flex-wrap select-none">
                <span className="font-mono text-[10px] text-slate-500 uppercase tracking-wider font-bold">Quick commands:</span>
                <button
                  onClick={() => executeCommand('neofetch')}
                  className="font-mono text-[11px] bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-600 px-2.5 py-1 rounded text-slate-300 hover:text-white transition-all duration-200"
                >
                  neofetch
                </button>
                <button
                  onClick={() => executeCommand('list-patches')}
                  className="font-mono text-[11px] bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-accent-lime/40 px-2.5 py-1 rounded text-accent-lime hover:text-white transition-all duration-200"
                >
                  list-patches
                </button>
                <button
                  onClick={() => executeCommand('projects')}
                  className="font-mono text-[11px] bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-accent-orange/40 px-2.5 py-1 rounded text-accent-orange hover:text-white transition-all duration-200"
                >
                  projects
                </button>
                <button
                  onClick={() => executeCommand('contact')}
                  className="font-mono text-[11px] bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-600 px-2.5 py-1 rounded text-slate-300 hover:text-white transition-all duration-200"
                >
                  contact
                </button>
              </div>

              {/* Terminal Stdin Input Bar */}
              <form onSubmit={handleTerminalSubmit} className="px-6 py-4 bg-slate-950 border-t border-slate-800 flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-accent-orange">abdullah@portfolio:~$</span>
                <input
                  ref={terminalInputRef}
                  type="text"
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  placeholder="Type 'help' or commands..."
                  className="flex-1 bg-transparent font-mono text-xs text-white placeholder-slate-600 outline-none border-none py-1"
                />
                <button type="submit" className="p-1.5 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-accent-lime hover:border-accent-lime/40 transition-all duration-200">
                  <Play size={12} className="fill-current" />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App

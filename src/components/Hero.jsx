import { motion } from 'framer-motion'
import { Terminal as TermIcon, ChevronDown, Monitor, Cpu, Download } from 'lucide-react'

const Hero = () => {
  const scrollToAbout = () => {
    const section = document.getElementById('about')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const openTerminal = () => {
    window.dispatchEvent(new CustomEvent('open-terminal'))
  }

  const handleDownloadResume = () => {
    const link = document.createElement('a')
    link.href = '/assets/Abdullah-Zulfiqar-resume.pdf'
    link.download = 'Abdullah-Zulfiqar-resume.pdf'
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center py-12 overflow-hidden bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 select-none">
      
      {/* Background visual layers */}
      <div className="absolute inset-0 dot-grid pointer-events-none opacity-[0.35] dark:opacity-[0.07]" />
      
      {/* Visual background gradient lights */}
      <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] bg-accent-lime/[0.015] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] bg-accent-orange/[0.015] blur-[120px] pointer-events-none" />

      {/* Asymmetric layout framework */}
      <div className="container-custom relative z-10 grid lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Asymmetric Typographic Block */}
        <div className="lg:col-span-7 flex flex-col text-left">
          
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 self-start bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono text-emerald-650 dark:text-accent-lime px-3 py-1.5 rounded-full mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-accent-lime animate-ping" />
            <span>OPEN TO REMOTE BACKEND &amp; SYSTEMS ROLES</span>
          </motion.div>

          {/* Main Title Stack */}
          <div className="relative mb-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-[13px] font-mono text-slate-400 dark:text-slate-500 font-semibold tracking-widest uppercase mb-1"
            >
              [ SYSTEMS &amp; BACKEND ENGINEER ]
            </motion.h2>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter leading-[0.9] text-slate-900 dark:text-white"
            >
              Abdullah <br />
              <span className="gradient-text-orange font-extrabold">Zulfiqar.</span>
            </motion.h1>
          </div>

          {/* Tagline / Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-400 font-medium max-w-lg mb-8 leading-relaxed font-sans"
          >
            Backend &amp; Systems Engineer building cloud-native Go/Kubernetes infrastructure, C++ kernel filesystem drivers, and local-first AI tooling. 14+ merged open-source contributions across CNCF OpenTelemetry, OpenKruise, urunc, Haiku OS, OWASP ZAP, and Keygate.
          </motion.p>

          {/* Quick Specifications list */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10 font-mono text-xs text-slate-500 border-t border-slate-200 dark:border-slate-900 pt-6 max-w-xl"
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] text-slate-400 dark:text-slate-600 uppercase">core_stack</span>
              <span className="text-slate-800 dark:text-slate-300 font-semibold">Go · Python · C++</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] text-slate-400 dark:text-slate-600 uppercase">oss_merged</span>
              <span className="text-emerald-600 dark:text-accent-lime font-semibold">14+ PRs (CNCF &amp; OS)</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] text-slate-400 dark:text-slate-600 uppercase">focus_areas</span>
              <span className="text-slate-800 dark:text-slate-300 font-semibold">K8s · Kernel · AI Infra</span>
            </div>
          </motion.div>

          {/* Core CTAs Callouts */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              className="btn-cyber flex items-center gap-2"
            >
              <Monitor size={15} />
              <span>EXPLORE DECK (.BUILDS)</span>
            </a>

            <button
              onClick={handleDownloadResume}
              className="btn-cyber flex items-center gap-2 text-emerald-600 dark:text-accent-lime border-emerald-600/40 dark:border-accent-lime/40 hover:bg-emerald-600 dark:hover:bg-accent-lime hover:text-white dark:hover:text-slate-950 transition-all duration-300"
            >
              <Download size={15} />
              <span>PULL RESUME (.PDF)</span>
            </button>
            
            <button
              onClick={openTerminal}
              className="btn-cyber-secondary flex items-center gap-2 group"
            >
              <TermIcon size={15} className="text-accent-orange group-hover:rotate-6 transition-transform" />
              <span>RUN PORTFOLIO SHELL (sh)</span>
            </button>
          </motion.div>

        </div>

        {/* Right Column: Dynamic target interface & me.png */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="lg:col-span-5 flex justify-center relative mt-6 lg:mt-0"
        >
          {/* Asymmetric target bounds layout */}
          <div className="relative group cursor-pointer" onClick={openTerminal}>
            
            {/* Holographic hud design details */}
            <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-accent-orange/40 group-hover:border-accent-orange group-hover:-top-4 group-hover:-left-4 transition-all duration-300" />
            <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-accent-orange/40 group-hover:border-accent-orange group-hover:-top-4 group-hover:-right-4 transition-all duration-300" />
            <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-accent-orange/40 group-hover:border-accent-orange group-hover:-bottom-4 group-hover:-left-4 transition-all duration-300" />
            <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-accent-orange/40 group-hover:border-accent-orange group-hover:-bottom-4 group-hover:-right-4 transition-all duration-300" />

            {/* Glowing holographic radar lines */}
            <div className="absolute inset-0 bg-accent-orange/[0.02] group-hover:bg-accent-orange/[0.04] rounded-full transition-all duration-300 pointer-events-none" />

            {/* Main profile layout */}
            <div className="p-4 bg-white dark:bg-slate-900/30 border border-slate-200 dark:border-slate-900 rounded-3xl transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(255,110,48,0.08)]">
              <div className="w-48 h-48 rounded-full overflow-hidden relative z-10 border border-slate-200 dark:border-slate-700/40 group-hover:border-accent-orange/60 transition-colors duration-500 shadow-inner">
                <img
                  src="/assets/me.png"
                  alt="Abdullah Zulfiqar"
                  className="w-full h-full object-cover opacity-95 group-hover:scale-105 transition-all duration-500"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.nextSibling.style.display = 'flex'
                  }}
                />
                <div className="w-full h-full items-center justify-center bg-slate-900 text-white font-mono text-3xl font-bold flex" style={{ display: 'none' }}>
                  AZ_DEV
                </div>
              </div>
            </div>

            {/* Click command HUD text */}
            <div className="mt-4 text-center font-mono select-none">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest block mb-0.5">TARGET ACTIVE STATUS</span>
              <span className="text-xs font-semibold text-emerald-600 dark:text-accent-lime group-hover:text-accent-orange group-hover:underline transition-colors duration-200 flex items-center justify-center gap-1.5">
                <TermIcon size={12} />
                CLICK TO LAUNCH INTERACTIVE CONSOLE
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Down Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block">
        <motion.button
          onClick={scrollToAbout}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-1 font-mono text-[9px] text-slate-500 hover:text-white transition-colors duration-200"
        >
          <span>SCROLL DOWN</span>
          <ChevronDown size={14} className="text-accent-orange" />
        </motion.button>
      </div>
    </section>
  )
}

export default Hero
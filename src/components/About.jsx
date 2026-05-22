import { motion } from 'framer-motion'
import { Cpu, CheckCircle2, Award, Terminal as TermIcon, FileCode, Layers } from 'lucide-react'

const About = () => {
  const highlights = [
    { title: 'Systems Programming', desc: 'Deep dive implementation concepts in C and C++, POSIX APIs, and concurrency.', icon: <Cpu size={16} /> },
    { title: 'OS Kernel Contributions', desc: 'Author of merged kernel patches in Haiku OS ranging from FS btrfs implementation to compression modules.', icon: <Layers size={16} /> },
    { title: 'Backend Pipelines', desc: 'Building high-correctness, scalable backend APIs using Node.js, Express, and SQL/NoSQL schemas.', icon: <FileCode size={16} /> },
    { title: 'Reverse Engineering', desc: 'Authorized decompiling of Android packages, patching logic checks, and editing layout resources.', icon: <TermIcon size={16} /> },
    { title: 'Academic Exploration', desc: 'Developing solid mathematical and systems foundations for AI/ML and deep learning architectures.', icon: <Award size={16} /> }
  ]

  return (
    <section id="about" className="section-padding relative border-t border-slate-200 dark:border-slate-900 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Visual background details */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent-orange/[0.015] blur-[100px] pointer-events-none" />

      <div className="container-custom relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-left mb-16 relative"
        >
          <span className="font-mono text-xs text-accent-orange font-bold uppercase tracking-widest block mb-2">// 01. PROFILE_OVERVIEW</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tighter">
            About <span className="gradient-text-orange font-extrabold">Me.</span>
          </h2>
          <div className="w-16 h-[2px] bg-accent-orange mt-4 rounded-full"></div>
        </motion.div>

        {/* Modular Grid Layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column - Core narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-6 space-y-6 text-slate-600 dark:text-slate-400 font-sans leading-relaxed text-base"
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight font-mono flex items-center gap-2">
              <span className="text-accent-orange font-bold font-mono">&gt;</span> SOFTWARE ENGINEER WITH A SYSTEMS BIAS
            </h3>
            
            <p>
              I am a Software Engineer undergraduate at PUCIT (University of the Punjab), Lahore, operating at the intersection of low-level systems architecture and practical production engineering. I build software with high standards of reliability and correctness, treating computer runtimes, compiler stacks, and operating system kernels as things to understand rather than black boxes.
            </p>

            <p>
              I actively contribute to real open-source codebases. In security toolchains, I have merged contributions in <span className="text-slate-900 dark:text-white font-medium">OWASP ZAP</span> (Java). In operating systems, I have merged core kernel patches in <span className="text-emerald-600 dark:text-accent-lime font-medium font-semibold">Haiku OS</span> (C++), working inside filesystem frameworks, memory abstractions, and decompression filters.
            </p>

            <p>
              My long-term aspiration is to grow into an independent researcher-engineer building scalable computing infrastructure. I value mathematical clarity, software performance, and code that ages elegantly over quick buzzwords and trends.
            </p>

            {/* Quick Specs Bento */}
            <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-slate-200 dark:border-slate-900">
              <div className="p-4 bg-white dark:bg-slate-900/30 border border-slate-200 dark:border-slate-900 rounded-2xl">
                <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500 uppercase block mb-1">Preferred Environment</span>
                <span className="text-slate-800 dark:text-slate-200 font-bold text-sm tracking-tight">Linux &amp; Systems</span>
                <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500 block mt-1">Arch Daily Driver</span>
              </div>
              <div className="p-4 bg-white dark:bg-slate-900/30 border border-slate-200 dark:border-slate-900 rounded-2xl">
                <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500 uppercase block mb-1">Affiliations</span>
                <span className="text-slate-800 dark:text-slate-200 font-bold text-sm tracking-tight">Open Source Dev</span>
                <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500 block mt-1">Haiku OS • OWASP ZAP</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Skill/Focus Highlights bento list */}
          <div className="lg:col-span-6 space-y-4">
            <h4 className="font-mono text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-6 pl-2">// CORE_COMPETENCY_LOG</h4>
            
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.08 * index }}
                viewport={{ once: true }}
                whileHover={{ x: 4 }}
                className="p-5 bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-900 hover:border-slate-300 dark:hover:border-slate-800 rounded-2xl flex gap-4 transition-all duration-300 relative group overflow-hidden"
              >
                {/* Visual hover border overlay */}
                <div className="absolute top-0 bottom-0 left-0 w-[2px] bg-accent-orange/0 group-hover:bg-accent-orange transition-all duration-300" />
                
                <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 text-accent-orange self-start group-hover:shadow-[0_0_10px_rgba(255,110,48,0.2)] transition-all duration-300">
                  {highlight.icon}
                </div>

                <div className="flex flex-col text-left">
                  <span className="text-sm font-bold text-slate-900 dark:text-white tracking-tight font-mono mb-1">{highlight.title}</span>
                  <span className="text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed">{highlight.desc}</span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  )
}

export default About
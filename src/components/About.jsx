import { motion } from 'framer-motion'
import { Cpu, Award, Terminal as TermIcon, FileCode, Layers } from 'lucide-react'

const About = () => {
  const highlights = [
    {
      title: 'Cloud-Native Go & Compilers (CNCF)',
      desc: '6 merged PRs across CNCF OpenTelemetry (Go AST & go/types instrumentation), OpenKruise (Kubernetes CloneSet controllers), and urunc (unikernel runtime).',
      icon: <Cpu size={16} />
    },
    {
      title: 'OS Kernel & Filesystem Drivers',
      desc: '3 merged C++ kernel patches in Haiku OS Btrfs (Zstd inline decompression, Volume::NumFreeBlocks() statvfs accounting, panic-free error recovery) plus active regular-extent & directory-iterator reviews.',
      icon: <Layers size={16} />
    },
    {
      title: 'Production Backend & Graph ETL',
      desc: 'Built FastAPI telemetry ingestion APIs and Python ETL pipelines normalizing logs from 100+ cloud/SaaS providers into Neo4j knowledge graphs at Broadstone Technologies.',
      icon: <FileCode size={16} />
    },
    {
      title: 'Developer Tooling & Local AI Infra',
      desc: 'Creator of Qareen (Go/Python/SQLite WAL+FTS5 personal intelligence daemon), Twin CLI (Go shell wrapper on Arch AUR), and DocSmith (Tree-sitter AST + CPG docs engine).',
      icon: <TermIcon size={16} />
    },
    {
      title: 'Security & Reverse Engineering',
      desc: 'Merged Java scanner tests in OWASP ZAP, Go backend fixes in Keygate, and authorized Android APK/Smali bytecode reverse engineering.',
      icon: <Award size={16} />
    }
  ]

  return (
    <section id="about" className="section-padding relative border-t border-slate-200 dark:border-slate-900 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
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
              <span className="text-accent-orange font-bold font-mono">&gt;</span> BACKEND &amp; SYSTEMS ENGINEER
            </h3>

            <p>
              I am a final-year Computer Science undergraduate at PUCIT (University of the Punjab, Lahore — graduating May 2027), working at the intersection of cloud-native backend systems, compilers, and operating system internals. I treat kernels, Kubernetes controllers, and language runtimes as systems to inspect and fix rather than black boxes.
            </p>

            <p>
              I have <span className="text-slate-900 dark:text-white font-semibold">14+ merged open-source contributions</span> across major production codebases: <span className="text-emerald-600 dark:text-accent-lime font-semibold">CNCF OpenTelemetry</span> (4 merged Go compiler-instrumentation PRs), <span className="text-emerald-600 dark:text-accent-lime font-semibold">CNCF OpenKruise</span> (Kubernetes controller fixes), <span className="text-emerald-600 dark:text-accent-lime font-semibold">CNCF urunc</span> (unikernel runtime), <span className="text-emerald-600 dark:text-accent-lime font-semibold">Haiku OS</span> (3 merged C++ Btrfs kernel patches), <span className="text-slate-900 dark:text-white font-medium">OWASP ZAP</span> (3 merged Java PRs), and <span className="text-slate-900 dark:text-white font-medium">Keygate</span> (2 merged Go PRs).
            </p>

            <p>
              Previously a Backend Developer Intern at <span className="text-slate-900 dark:text-white font-medium">Broadstone Technologies</span> (FastAPI, Python ETL, Neo4j) and an Arch User Repository maintainer (<span className="font-mono text-xs text-accent-orange">twin-cli-git</span>), I focus on writing deterministic, high-correctness software that ships cleanly in production.
            </p>

            {/* Quick Specs Bento */}
            <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-slate-200 dark:border-slate-900">
              <div className="p-4 bg-white dark:bg-slate-900/30 border border-slate-200 dark:border-slate-900 rounded-2xl">
                <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500 uppercase block mb-1">Environment</span>
                <span className="text-slate-800 dark:text-slate-200 font-bold text-sm tracking-tight">Arch Linux &amp; K8s</span>
                <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500 block mt-1">AUR Maintainer · LeetCode 270+</span>
              </div>
              <div className="p-4 bg-white dark:bg-slate-900/30 border border-slate-200 dark:border-slate-900 rounded-2xl">
                <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500 uppercase block mb-1">Open Source</span>
                <span className="text-slate-800 dark:text-slate-200 font-bold text-sm tracking-tight">14+ Merged PRs</span>
                <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500 block mt-1">CNCF · Haiku OS · OWASP ZAP</span>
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

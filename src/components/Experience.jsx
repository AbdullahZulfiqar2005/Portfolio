import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin, ExternalLink, GitBranch, Database, Cpu, Layers, ShieldCheck } from 'lucide-react'

const Experience = () => {
  const haikuPatches = [
    { name: 'btrfs_create() filesystem implementation', url: 'https://review.haiku-os.org/c/haiku/+/1531/13', desc: 'Wrote kernel implementation logic for btrfs file creation routines.' },
    { name: 'zstd decompression support (regular extent)', url: 'https://review.haiku-os.org/c/haiku/+/10325', desc: 'Added zstd compressed regular extent decoding filters to file read pipelines.' },
    { name: 'zstd decompression support (inline extent)', url: 'https://review.haiku-os.org/c/haiku/+/10309', desc: 'Resolved inline extent decompression paths within the btrfs driver kernel modules.' },
    { name: 'Unknown compression soft recovery handler', url: 'https://review.haiku-os.org/c/haiku/+/10263', desc: 'Prevented kernel panics by implementing soft recovery pathways for unknown algorithms.' }
  ]

  const zapPRs = [
    { name: 'OWASP ZAP Extensions PR #7013', url: 'https://github.com/zaproxy/zap-extensions/pull/7013', desc: 'Added robust unit tests in ascanrulesBeta to isolate scanner rules.' },
    { name: 'OWASP ZAP Extensions PR #7058 (Merged)', url: 'https://github.com/zaproxy/zap-extensions/pull/7058', desc: 'Improved regression safety of scanner rule verification layers.' }
  ]

  return (
    <section id="experience" className="section-padding relative border-t border-slate-200 dark:border-slate-900 bg-slate-50 dark:bg-slate-950/40 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <div className="absolute bottom-0 left-[10%] w-[350px] h-[350px] bg-accent-orange/[0.01] blur-[150px] pointer-events-none" />

      <div className="container-custom relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-left mb-16"
        >
          <span className="font-mono text-xs text-accent-orange font-bold uppercase tracking-widest block mb-2">// 04. EXPERIENCE_TIMELINE</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tighter">
            Work &amp; <span className="gradient-text-orange font-extrabold">Open Source.</span>
          </h2>
          <div className="w-16 h-[2px] bg-accent-orange mt-4 rounded-full" />
        </motion.div>

        {/* Timeline Stack */}
        <div className="max-w-4xl mx-auto relative border-l border-slate-200 dark:border-slate-800 pl-6 md:pl-10 space-y-12 text-left">
          
          {/* Timeline Dot Connector Indicator */}
          <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-accent-orange via-slate-200 dark:via-slate-800 to-transparent pointer-events-none" />

          {/* Experience Item: Haiku OS Kernel Contributions */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Timeline Dot */}
            <span className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-slate-50 dark:bg-slate-950 border-2 border-emerald-600 dark:border-accent-lime z-10 shadow-[0_0_8px_rgba(16,185,129,0.3)] dark:shadow-[0_0_8px_rgba(212,255,63,0.4)]" />
            
            <div className="cyber-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-emerald-600 dark:text-accent-lime">
                    <GitBranch size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white font-mono tracking-tight">Haiku OS &amp; Community</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-sans">Merged Kernel Code Contributions (C++)</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-950 px-3 py-1 border border-slate-200 dark:border-slate-900 rounded-md">
                  <Calendar size={12} className="text-emerald-600 dark:text-accent-lime" />
                  <span>ACTIVE KERNEL CONTRIBUTOR</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed mb-6">
                Active systems-level engineer focused on core kernel capabilities, writing C++ updates to filesystem drivers, memory decompressors, and resource controls:
              </p>

              {/* Haiku Patches grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                {haikuPatches.map((patch) => (
                  <a
                    key={patch.name}
                    href={patch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 bg-slate-50 dark:bg-slate-900/20 border border-slate-200 dark:border-slate-900/80 hover:border-emerald-500/30 dark:hover:border-accent-lime/30 rounded-2xl flex flex-col gap-1.5 transition-all duration-300 group/patch"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <span className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200 group-hover/patch:text-emerald-600 dark:group-hover/patch:text-accent-lime transition-colors duration-200 leading-tight">
                        {patch.name}
                      </span>
                      <ExternalLink size={12} className="text-slate-500 group-hover/patch:text-emerald-600 dark:group-hover/patch:text-accent-lime transition-colors duration-200 mt-0.5 flex-shrink-0" />
                    </div>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400 font-sans leading-tight">
                      {patch.desc}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Experience Item: OWASP ZAP Contributions */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Timeline Dot */}
            <span className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-slate-50 dark:bg-slate-950 border-2 border-emerald-600 dark:border-accent-lime z-10 shadow-[0_0_8px_rgba(16,185,129,0.3)] dark:shadow-[0_0_8px_rgba(212,255,63,0.4)]" />
            
            <div className="cyber-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-emerald-600 dark:text-accent-lime">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white font-mono tracking-tight">OWASP ZAP &amp; Security</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-sans">Open Source Security Tooling &amp; Testing (Java)</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-950 px-3 py-1 border border-slate-200 dark:border-slate-900 rounded-md">
                  <Calendar size={12} className="text-emerald-600 dark:text-accent-lime" />
                  <span>MERGED SECURITY PULL REQUESTS</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed mb-6">
                Contributed code rules and regression scan rule safeguards to the official OWASP ZAP Extensions repository. Improved scanning reliability and regression safety of rules while working within a mature CI/CD ecosystem and detailed peer-review pipeline:
              </p>

              {/* OWASP ZAP PRs grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                {zapPRs.map((pr) => (
                  <a
                    key={pr.name}
                    href={pr.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 bg-slate-50 dark:bg-slate-900/20 border border-slate-200 dark:border-slate-900/80 hover:border-emerald-500/30 dark:hover:border-accent-lime/30 rounded-2xl flex flex-col gap-1.5 transition-all duration-300 group/patch"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <span className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200 group-hover/patch:text-emerald-600 dark:group-hover/patch:text-accent-lime transition-colors duration-200 leading-tight">
                        {pr.name}
                      </span>
                      <ExternalLink size={12} className="text-slate-500 group-hover/patch:text-emerald-600 dark:group-hover/patch:text-accent-lime transition-colors duration-200 mt-0.5 flex-shrink-0" />
                    </div>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400 font-sans leading-tight">
                      {pr.desc}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Experience Item: Freelance Software Developer */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Timeline Dot */}
            <span className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-slate-50 dark:bg-slate-950 border-2 border-accent-orange z-10 shadow-[0_0_8px_rgba(255,110,48,0.4)]" />
            
            <div className="cyber-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-accent-orange">
                    <Briefcase size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white font-mono tracking-tight">Freelance Software Developer</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-sans">Security-Adjacent Tooling &amp; Backend Systems</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-950 px-3 py-1 border border-slate-200 dark:border-slate-900 rounded-md">
                  <Calendar size={12} className="text-accent-orange" />
                  <span>PRESENT // CLIENTS</span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mt-6">
                
                {/* Decompilation card */}
                <div className="p-4 bg-slate-50 dark:bg-slate-900/20 border border-slate-200 dark:border-slate-900/80 rounded-2xl flex flex-col text-left">
                  <span className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200 mb-2 flex items-center gap-1.5">
                    <Layers size={14} className="text-accent-orange" />
                    Authorized Android Reverse Eng.
                  </span>
                  <ul className="space-y-1.5 text-[11px] text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
                    <li>Decompiled APK classes to reverse-engineer control patterns triggered on program boots.</li>
                    <li>Patched logic validation gates and generated verified test distributions.</li>
                    <li>Manipulated layouts, graphics, and string tables directly within decompiled asset files.</li>
                  </ul>
                </div>

                {/* Digital invoicing card */}
                <div className="p-4 bg-slate-50 dark:bg-slate-900/20 border border-slate-200 dark:border-slate-900/80 rounded-2xl flex flex-col text-left">
                  <span className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200 mb-2 flex items-center gap-1.5">
                    <Database size={14} className="text-accent-orange" />
                    FBR compliant tax module
                  </span>
                  <ul className="space-y-1.5 text-[11px] text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
                    <li>Implemented compliant digital invoicing scripts in Python validating regional tax models.</li>
                    <li>Constructed MySQL query triggers to auto-stream invoice transactions.</li>
                    <li>Wrote strict unit tests ensuring reproducible, transaction-safe PDF generation.</li>
                  </ul>
                </div>

              </div>
            </div>
          </motion.div>

          {/* Experience Item: Education */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Timeline Dot */}
            <span className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-slate-50 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 z-10" />
            
            <div className="cyber-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-400">
                    <Cpu size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white font-mono tracking-tight">BS Computer Science</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-sans">PUCIT &mdash; University of the Punjab, Lahore</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-950 px-3 py-1 border border-slate-200 dark:border-slate-900 rounded-md">
                  <Calendar size={12} className="text-slate-400" />
                  <span>ONGOING // PUCIT</span>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
                Core coursework emphasizes computer networking protocols, database engine schemas, advanced algorithms, and systems architectures. Research projects focus on mathematical modeling, deep learning architectures, and high-performance algorithms.
              </p>
            </div>
          </motion.div>

          {/* Location details bento card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="cyber-card p-6 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400 font-mono">
              <MapPin size={16} className="text-accent-orange animate-pulse" />
              <span>Lahore, Pakistan &mdash; open to remote software roles.</span>
            </div>
            <a
              href="#contact"
              className="btn-cyber text-[11px]"
            >
              PING SYSTEM CONTRACTS
            </a>
          </motion.div>

        </div>

      </div>
    </section>
  )
}

export default Experience
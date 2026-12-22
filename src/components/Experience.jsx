import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin, ExternalLink, GitBranch, Database, Cpu, Layers, ShieldCheck, Cloud } from 'lucide-react'

const Experience = () => {
  const cncfPRs = [
    {
      name: 'OpenTelemetry #2079 (Merged)',
      url: 'https://github.com/open-telemetry/opentelemetry-go-compile-instrumentation/pull/2079',
      desc: 'Shared go/types universe for test host linkname validation in Go compile-time instrumentation.'
    },
    {
      name: 'OpenTelemetry #2074 (Merged)',
      url: 'https://github.com/open-telemetry/opentelemetry-go-compile-instrumentation/pull/2074',
      desc: 'Restricted ignore build-tag stripping strictly to leading line comments in AST processing.'
    },
    {
      name: 'OpenTelemetry #2014 (Merged)',
      url: 'https://github.com/open-telemetry/opentelemetry-go-compile-instrumentation/pull/2014',
      desc: 'Honored coverage implied by -covermode flag across nested Go instrumentation builds.'
    },
    {
      name: 'OpenTelemetry #1963 (Merged)',
      url: 'https://github.com/open-telemetry/opentelemetry-go-compile-instrumentation/pull/1963',
      desc: 'Treated mixed profiled and unprofiled main packages as ambiguous during instrumentation setup.'
    },
    {
      name: 'OpenKruise #2600 (Merged)',
      url: 'https://github.com/openkruise/kruise/pull/2600',
      desc: 'Fixed CloneSet rollouts stuck in ProgressDeadlineExceeded on new revision + deterministic clock tests.'
    },
    {
      name: 'OpenKruise #2675 (Open)',
      url: 'https://github.com/openkruise/kruise/pull/2675',
      desc: 'Cleared expired ImagePullJob/ImageListPullJob expectations on timeout and unblocked finalizer deletion.'
    },
    {
      name: 'urunc #1215 (Merged)',
      url: 'https://github.com/urunc-dev/urunc/pull/1215',
      desc: 'Added Go unikernel unit tests covering New, subnetMaskToCIDR, and createFile.'
    },
    {
      name: 'PipeCD #7659 (Open)',
      url: 'https://github.com/pipe-cd/pipecd/pull/7659',
      desc: 'Implemented batch/v1 Job and CronJob health status calculation in pipedv1 kubernetes_multicluster plugin.'
    }
  ]

  const haikuPatches = [
    {
      name: 'btrfs: Volume::NumFreeBlocks() (#11258 · Merged)',
      url: 'https://review.haiku-os.org/c/haiku/+/11258',
      desc: 'Engineered dynamic free-block accounting to resolve statvfs() volume reporting inaccuracies.'
    },
    {
      name: 'btrfs: Zstd inline extent decompression (#10309 · Merged)',
      url: 'https://review.haiku-os.org/c/haiku/+/10309',
      desc: 'Implemented Zstd decompression support for inline extents inside the Haiku Btrfs kernel driver.'
    },
    {
      name: 'btrfs: Unknown compression recovery (#10263 · Merged)',
      url: 'https://review.haiku-os.org/c/haiku/+/10263',
      desc: 'Replaced kernel panics with clean VFS error codes when encountering unknown compression types.'
    },
    {
      name: 'btrfs: DirectoryIterator & Zstd regular extents (#13183 / #10325 · Open)',
      url: 'https://review.haiku-os.org/c/haiku/+/13183',
      desc: 'Full directory entry traversal in DirectoryIterator::GetNext() and regular-extent Zstd decoding.'
    }
  ]

  const securityAndGoPRs = [
    {
      name: 'OWASP ZAP #7058 & #7013 (Merged)',
      url: 'https://github.com/zaproxy/zap-extensions/pull/7058',
      desc: 'Built integration and parameterized JUnit tests for exposed .git repository detection (GitMetadata & SourceCodeDisclosureGitScanRule).'
    },
    {
      name: 'OWASP ZAP #6950 (Merged)',
      url: 'https://github.com/zaproxy/zap-extensions/pull/6950',
      desc: 'Cleaned up internal TODO markers from user-facing BeanShell extension documentation.'
    },
    {
      name: 'Keygate #210 & #145 (Merged)',
      url: 'https://github.com/tabloy/keygate/pull/210',
      desc: 'Moved Go license renewal reminder math to UTC (#210) and hardened whitespace-only name validation (#145).'
    },
    {
      name: 'OpenSSF OSS-CRS #459 (Open)',
      url: 'https://github.com/ossf/oss-crs/pull/459',
      desc: 'Fixed local Buildx image loading (--load) into Docker during container build pipelines.'
    }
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

          <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-accent-orange via-slate-200 dark:via-slate-800 to-transparent pointer-events-none" />

          {/* Experience Item 1: Broadstone Technologies */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <span className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-slate-50 dark:bg-slate-950 border-2 border-accent-orange z-10 shadow-[0_0_8px_rgba(255,110,48,0.4)]" />

            <div className="cyber-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-accent-orange">
                    <Briefcase size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white font-mono tracking-tight">Backend Developer Intern</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-sans">Broadstone Technologies &mdash; Lahore (Onsite)</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-950 px-3 py-1 border border-slate-200 dark:border-slate-900 rounded-md">
                  <Calendar size={12} className="text-accent-orange" />
                  <span>JUN 2026 &ndash; AUG 2026</span>
                </div>
              </div>

              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed list-disc pl-5">
                <li>Built the ingestion API for the Cytex &ldquo;Document Hub&rdquo; in <span className="text-slate-900 dark:text-slate-200 font-medium">FastAPI</span>, standardizing cybersecurity telemetry into a strict data contract served to the frontend.</li>
                <li>Engineered a <span className="text-slate-900 dark:text-slate-200 font-medium">Python ETL pipeline</span> normalizing deeply nested JSON logs from 100+ cloud and SaaS providers (AWS, Azure, GCP) and mapping entity relationships into a <span className="text-slate-900 dark:text-slate-200 font-medium">Neo4j</span> knowledge graph.</li>
              </ul>
            </div>
          </motion.div>

          {/* Experience Item 2: CNCF Cloud-Native Open Source */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <span className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-slate-50 dark:bg-slate-950 border-2 border-emerald-600 dark:border-accent-lime z-10 shadow-[0_0_8px_rgba(16,185,129,0.3)] dark:shadow-[0_0_8px_rgba(212,255,63,0.4)]" />

            <div className="cyber-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-emerald-600 dark:text-accent-lime">
                    <Cloud size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white font-mono tracking-tight">CNCF Open Source Contributor</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-sans">OpenTelemetry · OpenKruise · urunc · PipeCD (Go &amp; Kubernetes)</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-950 px-3 py-1 border border-slate-200 dark:border-slate-900 rounded-md">
                  <Calendar size={12} className="text-emerald-600 dark:text-accent-lime" />
                  <span>6 MERGED CNCF PRS</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed mb-6">
                Contributing to CNCF cloud-native infrastructure across Go compile-time AST/type instrumentation, Kubernetes controller reconciliation loops, and unikernel runtimes:
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {cncfPRs.map((pr) => (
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

          {/* Experience Item 3: Haiku OS Kernel Contributions */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <span className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-slate-50 dark:bg-slate-950 border-2 border-emerald-600 dark:border-accent-lime z-10 shadow-[0_0_8px_rgba(16,185,129,0.3)] dark:shadow-[0_0_8px_rgba(212,255,63,0.4)]" />

            <div className="cyber-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-emerald-600 dark:text-accent-lime">
                    <GitBranch size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white font-mono tracking-tight">Haiku OS — Btrfs Kernel Driver</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-sans">Kernel Filesystem Contributions (C++ / Gerrit)</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-950 px-3 py-1 border border-slate-200 dark:border-slate-900 rounded-md">
                  <Calendar size={12} className="text-emerald-600 dark:text-accent-lime" />
                  <span>3 MERGED KERNEL PATCHES</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed mb-6">
                Systems-level contributor working directly inside Haiku OS&apos;s C++ Btrfs kernel filesystem driver, covering Zstd decompression pipelines, VFS volume accounting, and directory traversal:
              </p>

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

          {/* Experience Item 4: OWASP ZAP, Keygate & OpenSSF */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <span className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-slate-50 dark:bg-slate-950 border-2 border-emerald-600 dark:border-accent-lime z-10 shadow-[0_0_8px_rgba(16,185,129,0.3)] dark:shadow-[0_0_8px_rgba(212,255,63,0.4)]" />

            <div className="cyber-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-emerald-600 dark:text-accent-lime">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white font-mono tracking-tight">OWASP ZAP · Keygate · OpenSSF</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-sans">Security Tooling &amp; Go Backend Contributions (Java / Go / Docker)</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-950 px-3 py-1 border border-slate-200 dark:border-slate-900 rounded-md">
                  <Calendar size={12} className="text-emerald-600 dark:text-accent-lime" />
                  <span>5 MERGED PRS</span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {securityAndGoPRs.map((pr) => (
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

          {/* Experience Item 5: Freelance Software Developer */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <span className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-slate-50 dark:bg-slate-950 border-2 border-accent-orange z-10 shadow-[0_0_8px_rgba(255,110,48,0.4)]" />

            <div className="cyber-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-accent-orange">
                    <Briefcase size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white font-mono tracking-tight">Freelance Software Developer</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-sans">Backend Systems &amp; Android Bytecode Engineering (Remote)</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-950 px-3 py-1 border border-slate-200 dark:border-slate-900 rounded-md">
                  <Calendar size={12} className="text-accent-orange" />
                  <span>DEC 2025 &ndash; PRESENT</span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mt-6">
                <div className="p-4 bg-slate-50 dark:bg-slate-900/20 border border-slate-200 dark:border-slate-900/80 rounded-2xl flex flex-col text-left">
                  <span className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200 mb-2 flex items-center gap-1.5">
                    <Database size={14} className="text-accent-orange" />
                    ERPNext &amp; FBR Tax Module
                  </span>
                  <ul className="space-y-1.5 text-[11px] text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
                    <li>Built a Python backend module generating FBR-compliant digital invoices with regional tax calculations.</li>
                    <li>Integrated MySQL transactional storage and automated, reproducible PDF generation.</li>
                  </ul>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-slate-900/20 border border-slate-200 dark:border-slate-900/80 rounded-2xl flex flex-col text-left">
                  <span className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200 mb-2 flex items-center gap-1.5">
                    <Layers size={14} className="text-accent-orange" />
                    Authorized Android APK / Smali Analysis
                  </span>
                  <ul className="space-y-1.5 text-[11px] text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
                    <li>Decompiled Android APKs into Smali bytecode to inspect startup control flow and resource layouts.</li>
                    <li>Patched validation logic, modified UI XML resources, and recompiled custom-signed client builds.</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Experience Item 6: Education */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <span className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-slate-50 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 z-10" />

            <div className="cyber-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-400">
                    <Cpu size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white font-mono tracking-tight">BS Computer Science</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-sans">PUCIT &mdash; University of the Punjab, Lahore (CGPA 3.10 / 4.00)</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-950 px-3 py-1 border border-slate-200 dark:border-slate-900 rounded-md">
                  <Calendar size={12} className="text-slate-400" />
                  <span>EXPECTED MAY 2027</span>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
                Coursework focused on Parallel &amp; Distributed Computing, Operating Systems, Computer Networks, Database Internals, and Algorithms.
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
              <span>Lahore, Pakistan (UTC+5) &mdash; open to remote backend &amp; systems roles.</span>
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

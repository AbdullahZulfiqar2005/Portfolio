import { motion } from 'framer-motion'
import { Cpu, Network, Database, BrainCircuit, Globe, Wrench } from 'lucide-react'

const skillGroups = [
  {
    title: 'Languages',
    subtitle: 'Systems, backend, and automation.',
    icon: <Cpu size={16} />,
    type: 'logos',
    skills: [
      { name: 'Go', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg' },
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
      { name: 'C', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg' },
      { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
      { name: 'Kotlin', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg' }
    ]
  },
  {
    title: 'Backend & Cloud Native',
    subtitle: 'Distributed services & data stores.',
    icon: <Database size={16} />,
    type: 'logos',
    skills: [
      { name: 'Kubernetes', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
      { name: 'FastAPI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
      { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
      { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
      { name: 'SQLite', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg' },
      { name: 'Neo4j', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/neo4j/neo4j-original.svg' }
    ]
  },
  {
    title: 'Systems & DevOps',
    subtitle: 'Linux internals, CI/CD & runtime.',
    icon: <Wrench size={16} />,
    type: 'logos',
    skills: [
      { name: 'Linux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
      { name: 'Bash', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg' },
      { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
      { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
      { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' }
    ]
  },
  {
    title: 'Core CS & Systems',
    subtitle: 'Low-level architecture & theory.',
    icon: <Network size={16} />,
    type: 'list',
    items: [
      { name: 'OS Kernels & Btrfs Filesystems' },
      { name: 'Kubernetes Controllers & Reconciliation' },
      { name: 'Go AST, go/types & Tree-sitter CPGs' },
      { name: 'Parallel & Distributed Computing' },
      { name: 'Algorithms & Data Structures (LC 270+)' }
    ]
  },
  {
    title: 'Web & Mobile',
    subtitle: 'Full-stack & client interfaces.',
    icon: <Globe size={16} />,
    type: 'logos',
    skills: [
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Django', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg' },
      { name: 'Flutter', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
      { name: 'Android', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg' },
      { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
      { name: 'Firebase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' }
    ]
  },
  {
    title: 'AI Infra & Security',
    subtitle: 'Specialized engineering depth.',
    icon: <BrainCircuit size={16} />,
    type: 'list',
    items: [
      { name: 'Hybrid Search (SQLite WAL/FTS5 + Vectors)' },
      { name: 'Android APK / Smali Reverse Engineering' },
      { name: 'Graph ETL & Knowledge Graphs (Neo4j)' },
      { name: 'AUR Package Maintenance (twin-cli-git)' },
      { name: 'Automated Code & AST Verification' }
    ]
  }
]

const Skills = () => {
  return (
    <section id="skills" className="section-padding relative border-t border-slate-200 dark:border-slate-900 bg-slate-50 dark:bg-slate-950/40 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <div className="absolute top-[10%] left-[-10%] w-[350px] h-[350px] bg-accent-lime/[0.015] blur-[120px] pointer-events-none" />

      <div className="container-custom relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-left mb-16"
        >
          <span className="font-mono text-xs text-emerald-600 dark:text-accent-lime font-bold uppercase tracking-widest block mb-2">// 02. SKILLS_AND_SPECS</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tighter">
            Skills &amp; <span className="gradient-text-cyan font-extrabold">Tooling.</span>
          </h2>
          <div className="w-16 h-[2px] bg-emerald-600 dark:bg-accent-lime mt-4 rounded-full" />
        </motion.div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="cyber-card relative group flex flex-col p-6"
            >
              <div className="absolute top-2 right-2 font-mono text-[8px] text-slate-400 dark:text-slate-700 select-none">
                0x0{index + 1}
              </div>

              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-emerald-600 dark:text-accent-lime group-hover:shadow-[0_0_10px_rgba(16,185,129,0.15)] dark:group-hover:shadow-[0_0_10px_rgba(212,255,63,0.15)] transition-all duration-300">
                  {group.icon}
                </div>
                <div className="flex flex-col text-left">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white font-mono tracking-tight">{group.title}</h3>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-sans">{group.subtitle}</span>
                </div>
              </div>

              <div className="w-full h-[1px] bg-slate-200 dark:bg-slate-900 my-4" />

              {group.type === 'logos' && (
                <div className="grid grid-cols-3 gap-2">
                  {group.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ scale: 1.04 }}
                      className="flex flex-col items-center justify-center p-3.5 rounded-xl bg-slate-100/50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-900/80 hover:border-slate-300 dark:hover:border-slate-800/80 transition-all duration-300 hover:bg-white dark:hover:bg-slate-950 group/item"
                    >
                      <div className="w-8 h-8 mb-2 flex items-center justify-center transition-all duration-300">
                        <img
                          src={skill.icon}
                          alt={skill.name}
                          className="max-w-full max-h-full"
                        />
                      </div>
                      <span className="text-[10px] font-mono font-medium text-slate-500 dark:text-slate-400 group-hover/item:text-slate-900 dark:group-hover/item:text-white transition-colors duration-200 text-center leading-none">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              )}

              {group.type === 'list' && (
                <div className="space-y-2">
                  {group.items.map((item, idx) => (
                    <motion.div
                      key={item.name}
                      whileHover={{ x: 6 }}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-100/50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-900/80 hover:border-slate-300 dark:hover:border-slate-800 transition-all duration-200 text-left"
                    >
                      <span className="font-mono text-[9px] text-emerald-600 dark:text-accent-lime font-bold select-none">[0{idx + 1}]</span>
                      <span className="font-mono text-xs text-slate-700 dark:text-slate-300 font-semibold">{item.name}</span>
                    </motion.div>
                  ))}
                </div>
              )}

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Skills

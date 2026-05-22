import { motion } from 'framer-motion'
import { Terminal as TermIcon, ShieldAlert, Cpu, Network, Database, BrainCircuit, Globe, Wrench } from 'lucide-react'

const skillGroups = [
  {
    title: 'Languages',
    subtitle: 'System, application, and scripts.',
    icon: <Cpu size={16} />,
    type: 'logos',
    skills: [
      { name: 'Go', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg' },
      { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
      { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
      { name: 'C', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg' },
      { name: 'Kotlin', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg' },
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' }
    ]
  },
  {
    title: 'Backend & Systems',
    subtitle: 'High reliability under computational loads.',
    icon: <Database size={16} />,
    type: 'logos',
    skills: [
      { name: 'Spring Boot', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg' },
      { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
      { name: 'Linux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
      { name: 'Bash', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg' }
    ]
  },
  {
    title: 'Mobile & Frontends',
    subtitle: 'User interaction interfaces.',
    icon: <Globe size={16} />,
    type: 'logos',
    skills: [
      { name: 'Flutter', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' }
    ]
  },
  {
    title: 'Core CS Architecture',
    subtitle: 'Low-level structural patterns.',
    icon: <Network size={16} />,
    type: 'list',
    items: [
      { name: 'Data Structures & Algorithms' },
      { name: 'Operating Systems & Threading' },
      { name: 'Computer Networks (Kurose)' },
      { name: 'Relational Database Design' },
      { name: 'Software Design & OOP' }
    ]
  },
  {
    title: 'Toolchains & Devops',
    subtitle: 'Compilers, pipes, and deployment.',
    icon: <Wrench size={16} />,
    type: 'logos',
    skills: [
      { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
      { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
      { name: 'Firebase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' }
    ]
  },
  {
    title: 'Research & Depth',
    subtitle: 'Academic explorations.',
    icon: <BrainCircuit size={16} />,
    type: 'list',
    items: [
      { name: 'AI & Deep Learning (Architectures)' },
      { name: 'Reverse Engineering (Logic Gates)' },
      { name: 'Distributed Systems & Reliability' }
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
              {/* Corner Indicators */}
              <div className="absolute top-2 right-2 font-mono text-[8px] text-slate-400 dark:text-slate-700 select-none">
                0x0{index + 1}
              </div>

              {/* Card Title Header */}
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

              {/* Card Skill content grid */}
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

              {/* Sleek CS spec lists with hover reveal (no progress bars) */}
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

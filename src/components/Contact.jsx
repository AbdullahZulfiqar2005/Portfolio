import { motion } from 'framer-motion'
import { useState } from 'react'
import { Mail, Github, Linkedin, Send, MapPin, Phone, Terminal as TermIcon } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'success' or 'error'

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)
    
    try {
      // Create mailto link with form data
      const mailtoLink = `mailto:abdullahzulfiqar580@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`
      
      // Open default email client
      window.open(mailtoLink, '_blank')
      
      // Show success message
      setSubmitStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
      
      // Reset status after 3 seconds
      setTimeout(() => {
        setSubmitStatus(null)
      }, 3000)
      
    } catch (error) {
      setSubmitStatus('error')
      console.error('Error sending email:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/AbdullahZulfiqar2005',
      icon: <Github size={18} />,
      color: 'hover:text-accent-orange hover:border-accent-orange/40'
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/abdullah-zulfiqar-7a4240287',
      icon: <Linkedin size={18} />,
      color: 'hover:text-accent-lime hover:border-accent-lime/40'
    },
    {
      name: 'Email',
      url: 'mailto:abdullahzulfiqar580@gmail.com',
      icon: <Mail size={18} />,
      color: 'hover:text-accent-blue hover:border-accent-blue/40'
    }
  ]

  return (
    <section id="contact" className="section-padding relative border-t border-slate-200 dark:border-slate-900 bg-slate-50 dark:bg-slate-950/40 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <div className="absolute top-[30%] left-[-10%] w-[350px] h-[350px] bg-accent-orange/[0.015] blur-[150px] pointer-events-none" />

      <div className="container-custom relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-left mb-16"
        >
          <span className="font-mono text-xs text-emerald-600 dark:text-accent-lime font-bold uppercase tracking-widest block mb-2">// 05. CONTRACTS_AND_COMMS</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tighter">
            Get In <span className="gradient-text-cyan font-extrabold">Touch.</span>
          </h2>
          <div className="w-16 h-[2px] bg-emerald-600 dark:bg-accent-lime mt-4 rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          {/* Left Column: Specs Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="cyber-card p-6 text-left">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-mono tracking-tight mb-6">COMMS_DECRYPTED</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-emerald-600 dark:text-accent-lime">
                    <Mail size={16} />
                  </div>
                  <div>
                    <h4 className="font-mono text-xs font-bold text-slate-400 dark:text-slate-500 uppercase">SYS_INBOX</h4>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-0.5">abdullahzulfiqar580@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-emerald-600 dark:text-accent-lime">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <h4 className="font-mono text-xs font-bold text-slate-400 dark:text-slate-500 uppercase">SYS_LOCATION</h4>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-0.5">Lahore, Pakistan // Asia</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-emerald-600 dark:text-accent-lime">
                    <Phone size={16} />
                  </div>
                  <div>
                    <h4 className="font-mono text-xs font-bold text-slate-400 dark:text-slate-500 uppercase">SYS_QUEUE</h4>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-0.5">Available for remote operations</p>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-900/60">
                <h4 className="font-mono text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">// ROUTE_CHANNELS</h4>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-3 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-900 text-slate-500 dark:text-slate-400 transition-all duration-300 ${social.color}`}
                      title={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Warning block */}
            <div className="p-5 bg-slate-200/30 dark:bg-slate-900/20 border border-slate-200 dark:border-slate-900 rounded-2xl text-left font-mono text-[11px] text-slate-600 dark:text-slate-500 leading-relaxed">
              <span className="text-emerald-650 dark:text-accent-lime font-bold block mb-1">⚡ INTERACTIVE SHELL SHORTCUT</span>
              <span>You can activate the portfolio systems shell by clicking the <span className="text-emerald-650 dark:text-accent-lime font-bold">sh</span> button in the top navigation bar or typing <span className="text-slate-700 dark:text-slate-300">"help"</span> in the console.</span>
            </div>
          </motion.div>

          {/* Right Column: Clean input form card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <div className="cyber-card p-8 text-left">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-mono tracking-tight mb-6">TRANSMIT_MESSAGE</h3>

              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-emerald-50 dark:bg-accent-lime/10 border border-emerald-200/60 dark:border-accent-lime/20 rounded-xl">
                  <p className="text-emerald-700 dark:text-accent-lime font-mono text-xs leading-relaxed">
                    ✅ COMMS PIPELINE INITIATED. Your client mailer should have launched. Alternatively, mail directly to abdullahzulfiqar580@gmail.com
                  </p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                  <p className="text-red-400 font-mono text-xs leading-relaxed">
                    ❌ CORRUPTION ON PIPELINE. Please fallback and email abdullahzulfiqar580@gmail.com
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-mono text-xs text-slate-650 dark:text-slate-400 font-semibold select-none">SENDER_NAME</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g. Linus Torvalds"
                      className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-900 focus:border-accent-lime rounded-xl outline-none font-mono text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 transition-all duration-300"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="font-mono text-xs text-slate-650 dark:text-slate-400 font-semibold select-none">SENDER_EMAIL</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g. linus@kernel.org"
                      className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-900 focus:border-accent-lime rounded-xl outline-none font-mono text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="subject" className="font-mono text-xs text-slate-655 dark:text-slate-400 font-semibold select-none">COMMS_SUBJECT</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g. Systems Engineering Contract Offer"
                    className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-900 focus:border-accent-lime rounded-xl outline-none font-mono text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 transition-all duration-300"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="font-mono text-xs text-slate-655 dark:text-slate-400 font-semibold select-none">COMMS_PAYLOAD_BODY</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    placeholder="e.g. Hi Abdullah, we viewed your Haiku FS patches and want to talk..."
                    className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-900 focus:border-accent-lime rounded-xl outline-none font-mono text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 resize-none transition-all duration-300"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-cyber-lime flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed select-none"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                      <span>LAUNCHING MAILER...</span>
                    </>
                  ) : (
                    <>
                      <Send size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      <span>TRANSMIT CONTRACT MSG</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  )
}

export default Contact
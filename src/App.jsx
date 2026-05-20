import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm, ValidationError } from '@formspree/react';
import { 
  Terminal, 
  Code, 
  User, 
  Globe, 
  ExternalLink, 
  Cpu, 
  Bolt, 
  Layers, 
  Wifi,
  AppWindow,
  Briefcase,
  Mail,
  ArrowRight,
  Download,
  MapPin,
  Award
} from 'lucide-react';
import './index.css';
import ProfilePic from './assets/me.jpeg';
import ChatCPTCert from './assets/chatgpt.jpeg';
import DeloitteCert from './assets/deloitte.jpeg';

const GithubIcon = ({ size = 24 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const LinkedinIcon = ({ size = 24 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const InstagramIcon = ({ size = 24 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const PROJECTS = [
  {
    title: "MoneyManage – AI Financial System",
    desc: "AI-powered financial assistant that helps users manage income, expenses, and financial behavior using natural language processing and smart analytics.",
    features: [
      "AI-based transaction input",
      "Real-time financial dashboard",
      "Hybrid cloud + offline storage",
      "Secure transaction system",
      "Mobile APK support"
    ],
    tech: ["React", "Node.js", "Firebase", "AI APIs", "Capacitor"],
    img: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=800",
    link: "https://money-manage-rouge.vercel.app"
  },
  {
    title: "XI TrustOps – AI Governance Platform",
    desc: "AI system for analyzing machine learning models, evaluating trust, risk, and compliance using structured analysis pipelines.",
    features: [
      "Model file analysis system",
      "Risk evaluation engine",
      "Audit logs dashboard",
      "Offline-first architecture"
    ],
    tech: ["React", "FastAPI", "MongoDB", "IndexedDB"],
    img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    link: "#"
  },
  {
    title: "AIVORA – AI Safety & Assistance",
    desc: "A full-stack AI-powered assistant platform designed for real-time help, emergency SOS alerts, and location-based safety tracking.",
    features: [
      "AI chatbot assistant",
      "SOS emergency system",
      "Live location tracking",
      "Web + Android app",
      "Real-time communication"
    ],
    tech: ["HTML", "CSS", "JS", "Node.js", "Express", "Firebase"],
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
    link: "#"
  }
];

const CERTIFICATES = [
  {
    id: 1,
    title: "ChatGPT Assistant Certification",
    org: "AI Institute",
    desc: "Certified in AI assistant usage and prompt-based productivity systems",
    category: "AI",
    img: ChatCPTCert
  },
  {
    id: 2,
    title: "Deloitte Data Analytics Certificate",
    org: "Deloitte",
    desc: "Completed training in data analysis, visualization, and business insights",
    category: "Data",
    img: DeloitteCert
  },
  {
    id: 3,
    title: "Google Cloud Skill Badges (13 badges)",
    org: "Google Cloud",
    desc: "Completed multiple Google Cloud modules including cloud computing, storage, and infrastructure basics",
    category: "Cloud",
    img: "https://images.unsplash.com/photo-1484662020986-75935d2ebc66?auto=format&fit=crop&q=80&w=800"
  }
];

const ExperienceSection = () => (
  <section id="experience" className="mb-40">
    <div className="section-title-wrap">
      <p className="section-tag">HISTORY.LOG</p>
      <h2 className="section-title">EXPERIENCE</h2>
      <div className="section-line"></div>
    </div>
    <div className="space-y-8 max-w-3xl mx-auto">
      {[
        { role: "Independent Full-Stack Developer", desc: "Built production-grade AI systems with focus on scalability and security." },
        { role: "Systems Architect", desc: "Experience in end-to-end full-stack development, robust APIs, and cloud integration." },
        { role: "Team Lead - AIVORA", desc: "Led development and collaboration on the AIVORA safety platform project." }
      ].map((exp, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="p-6 bg-cyan-400/5 border-l-2 border-cyan-400 rounded-r-xl"
        >
          <h3 className="text-xl font-bold text-cyan-400">{exp.role}</h3>
          <p className="text-slate-400 mt-2">{exp.desc}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

const Modal = ({ isOpen, onClose, children }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-md"
        />
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative bg-[#020406] border border-cyan-400/20 rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        >
          <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors">
            <Terminal size={20} className="text-cyan-400" />
          </button>
          {children}
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

function App() {
  const [showMain, setShowMain] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const [certFilter, setCertFilter] = useState('All');
  const [state, handleSubmit] = useForm('xgoqojoq');

  const filteredCerts = certFilter === 'All' 
    ? CERTIFICATES 
    : CERTIFICATES.filter(c => c.category === certFilter);

  return (
    <div className="min-h-screen bg-[#020406] text-white">
      <AnimatePresence>
        {!showMain ? (
          <motion.div 
            key="intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
            transition={{ duration: 1 }}
            id="intro"
          >
            <div className="intro-main">
              <motion.div 
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="intro-card"
              >
                <div className="intro-left">
                  <div className="status-line">
                    <div className="status-dot"></div>
                    <span>SYSTEM READY // CYAN v1.0</span>
                  </div>
                  <h1>Welcome to <br /> my Portfolio</h1>
                  <p className="desc">
                    Architecting the next generation of AI-integrated web systems. 
                    Focused on high-performance, intelligent operations.
                  </p>
                  <div className="btn-group">
                    <button onClick={() => setShowMain(true)} className="tactical-btn">
                      <Terminal size={14} /> Me
                    </button>
                    <a href="https://github.com/Sanskar-07-s" target="_blank" className="tactical-btn p-2">
                       <GithubIcon size={18} />
                    </a>
                    <a href="https://www.linkedin.com/in/sanskar-dhat-951673382/?isSelfProfile=true" target="_blank" className="tactical-btn p-2">
                       <LinkedinIcon size={18} />
                    </a>
                  </div>
                </div>

                <div className="orbit-container">
                   <div className="orbit-header">
                      <span>CORE INTERFACE</span>
                      <span className="online-tag">ONLINE</span>
                   </div>
                   <div className="orbit-box">
                      <div className="orbit-ring">
                         <i className="i1"><Layers size={14} /></i>
                         <i className="i2"><Bolt size={14} /></i>
                         <i className="i3"><Code size={14} /></i>
                         <i className="i4"><Wifi size={14} /></i>
                      </div>
                      <div className="orbit-core">
                         <span>SYNC</span>
                      </div>
                   </div>
                   <div className="orbit-stats">
                      <div className="stat-item">
                         <h4>03</h4>
                         <p>Active Nodes</p>
                      </div>
                      <div className="stat-item">
                         <h4>4.2ms</h4>
                         <p>latency</p>
                      </div>
                   </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {/* Header / Nav */}
            <header>
               <nav className="nav-container">
                  <ul className="nav-list">
                     <li className={`nav-item ${activeTab === 'home' ? 'active' : ''}`} onClick={() => { setActiveTab('home'); document.getElementById('home').scrollIntoView({ behavior: 'smooth' }); }}>
                        <User size={16} /> Home
                     </li>
                     <li className={`nav-item ${activeTab === 'about' ? 'active' : ''}`} onClick={() => { setActiveTab('about'); document.getElementById('about').scrollIntoView({ behavior: 'smooth' }); }}>
                        <Briefcase size={16} /> About
                     </li>
                     <li className={`nav-item ${activeTab === 'projects' ? 'active' : ''}`} onClick={() => { setActiveTab('projects'); document.getElementById('projects').scrollIntoView({ behavior: 'smooth' }); }}>
                        <AppWindow size={16} /> Work
                     </li>
                     <li className={`nav-item ${activeTab === 'certs' ? 'active' : ''}`} onClick={() => { setActiveTab('certs'); document.getElementById('certs').scrollIntoView({ behavior: 'smooth' }); }}>
                        <Award size={16} /> Certs
                     </li>
                     <li className={`nav-item ${activeTab === 'contact' ? 'active' : ''}`} onClick={() => { setActiveTab('contact'); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }); }}>
                        <Mail size={16} /> Contact
                     </li>
                  </ul>
               </nav>
            </header>

            <main className="max-w-6xl mx-auto px-6 py-40">
              
              {/* HOME SECTION */}
              <section id="home" className="mb-40">
                <div className="flex flex-col md:flex-row gap-20 items-center">
                   <div className="flex-1">
                      <div className="inline-block px-4 py-1 bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 rounded-full text-xs font-mono mb-8">
                         • SYSTEM ARCHITECT AVAILABLE
                      </div>
                      <h2 className="text-6xl font-bold mb-6 font-primary text-white">Hi, I'm <span className="text-cyan-400">Sanskar</span></h2>
                      <h3 className="text-3xl font-secondary text-cyan-400/60 mb-8 italic">Full Stack AI Developer</h3>
                      <p className="text-slate-400 mb-10 text-lg leading-relaxed max-w-xl">
                        Merging traditional full-stack excellence with modern AI automation. 
                        Building production-grade systems that think and interact naturally.
                      </p>
                      <div className="flex gap-4 items-center">
                         <p className="flex items-center gap-2 text-xs text-slate-500"><MapPin size={14} className="text-cyan-400" /> Kolhapur, Maharashtra, India</p>
                         <p className="flex items-center gap-2 text-xs text-slate-500"><Bolt size={14} className="text-cyan-400" /> High Performance</p>
                      </div>
                      <div className="mt-12 flex gap-4">
                        <button className="tactical-btn py-3 px-8 text-base">
                          Hire Me <ArrowRight size={16} />
                        </button>
                        <button className="bg-transparent border-2 border-cyan-400 text-cyan-400 rounded-xl px-8 py-3 font-semibold hover:bg-cyan-400 hover:text-black transition-all">
                          Download CV
                        </button>
                      </div>
                   </div>
                    <div style={{ width: '400px', height: '634px' }} className="bg-cyan-400/5 rounded-2xl relative overflow-hidden border border-cyan-400/10 group flex-shrink-0">
                       <img 
                         src={ProfilePic} 
                         style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 20%' }}
                         className="filter grayscale group-hover:grayscale-0 transition-all duration-700" 
                         alt="Sanskar" 
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-[#020406] via-transparent to-transparent opacity-40"></div>
                    </div>
                </div>
              </section>

              {/* ABOUT SECTION */}
              <section id="about" className="mb-40">
                <div className="section-title-wrap">
                  <p className="section-tag">IDENTITY.EXE</p>
                  <h2 className="section-title">ABOUT ME</h2>
                  <div className="section-line"></div>
                </div>
                <div className="flex flex-col md:flex-row gap-20 items-stretch max-w-6xl mx-auto">
                  <div className="photo-box flex-shrink-0 self-start">
                    <img src={ProfilePic} style={{ width: '400px', height: '634px', objectFit: 'cover', borderRadius: '12px' }} alt="About" />
                    <span className="tape tape-tl"></span>
                    <span className="tape tape-br"></span>
                  </div>
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="flex-1 bg-cyan-400/[0.03] border border-cyan-400/10 p-12 rounded-[2.5rem] relative overflow-hidden group flex flex-col justify-center"
                  >
                    {/* Decorative Scanner Line */}
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-20 group-hover:animate-scan" />
                    
                    <div className="space-y-10 text-slate-200 leading-relaxed text-xl relative z-10">
                      <motion.p 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        I am a <span className="text-cyan-400 font-bold drop-shadow-[0_0_8px_rgba(0,242,255,0.4)]">passionate AI Developer</span> and Full-Stack Engineer driven by the challenge of creating intelligent digital infrastructures.
                      </motion.p>
                      
                      <motion.p 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        My journey is defined by a <span className="text-white font-semibold">rigorous focus on AI safety</span> and system design, as seen in projects like <span className="text-cyan-400 font-bold italic">XI TrustOps</span> and <span className="text-cyan-400 font-bold italic">MoneyManage</span>.
                      </motion.p>
                      
                      <motion.p 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 }}
                      >
                        I specialize in building <span className="text-cyan-400 border-b border-cyan-400/30">production-grade systems</span> using Python, Node.js, and modern LLM integrations.
                      </motion.p>
                    </div>

                    {/* Corner accents */}
                    <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-cyan-400/20" />
                    <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-cyan-400/20" />
                  </motion.div>
                </div>
              </section>

              {/* PROJECTS SECTION */}
              <section id="projects" className="mb-40">
                <div className="section-title-wrap">
                  <p className="section-tag">OPERATIONS.LOG</p>
                  <h2 className="section-title">FEATURED WORK</h2>
                  <div className="section-line"></div>
                </div>
                <div className="project-grid">
                  {PROJECTS.map((p, i) => (
                    <motion.div 
                      key={i}
                      whileHover={{ y: -10 }}
                      className="project-card cursor-pointer"
                      onClick={() => setSelectedProject(p)}
                    >
                      <img src={p.img} className="project-img" alt={p.title} />
                      <h3 className="text-xl font-bold mb-2 text-cyan-400">{p.title}</h3>
                      <p className="text-sm text-slate-400 mb-6 line-clamp-2">{p.desc}</p>
                      <div className="project-tags">
                        {p.tech.slice(0, 3).map(t => <span key={t} className="tag">{t}</span>)}
                        {p.tech.length > 3 && <span className="tag">+{p.tech.length - 3}</span>}
                      </div>
                      <div className="flex gap-4 mt-6">
                        <span className="text-cyan-400 text-xs flex items-center gap-2">View Details <ArrowRight size={12} /></span>
                        {p.link !== "#" && (
                           <a href={p.link} target="_blank" className="ml-auto tactical-btn text-[10px] py-1">Live <ExternalLink size={10} /></a>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* CERTIFICATES SECTION */}
              <section id="certs" className="mb-40">
                <div className="section-title-wrap">
                  <p className="section-tag">VERIFIED.PFX</p>
                  <h2 className="section-title">CERTIFICATIONS</h2>
                  <div className="section-line"></div>
                </div>
                
                {/* Filter Tabs */}
                <div className="flex justify-center gap-4 mb-12">
                  {['All', 'AI', 'Cloud', 'Data'].map(filter => (
                    <button 
                      key={filter}
                      onClick={() => setCertFilter(filter)}
                      className={`px-6 py-2 rounded-full text-xs font-mono transition-all ${
                        certFilter === filter 
                          ? 'bg-cyan-400 text-black shadow-[0_0_15px_rgba(0,242,255,0.5)]' 
                          : 'bg-white/5 text-slate-400 hover:bg-white/10'
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>

                <div className="project-grid">
                   <AnimatePresence mode="popLayout">
                    {filteredCerts.map((cert) => (
                      <motion.div 
                        key={cert.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        whileHover={{ y: -10 }}
                        onClick={() => setSelectedCert(cert)}
                        className="project-card cursor-pointer"
                      >
                         <img src={cert.img} className="project-img" alt={cert.title} />
                         <span className="tag mb-2 inline-block">{cert.category}</span>
                         <h3 className="text-xl font-bold mb-2 text-cyan-400">{cert.title}</h3>
                         <p className="text-xs text-slate-500 mb-2 font-mono">{cert.org}</p>
                         <p className="text-sm text-slate-400 line-clamp-2">{cert.desc}</p>
                         <div className="mt-6">
                            <span className="text-cyan-400 text-xs flex items-center gap-2">View Certificate <ArrowRight size={12} /></span>
                         </div>
                      </motion.div>
                    ))}
                   </AnimatePresence>
                </div>
              </section>

              <ExperienceSection />

              {/* CONTACT SECTION */}
              <section id="contact" className="py-20 border-t border-cyan-400/10 relative overflow-hidden">
                {/* Subtle Background Grid */}
                <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none" />

                <div className="section-title-wrap relative z-10">
                  <p className="section-tag">CONNECT.SYS</p>
                  <h2 className="section-title">GET IN TOUCH</h2>
                  <div className="section-line"></div>
                </div>

                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 relative z-10">
                   <div className="space-y-12">
                      <div className="flex gap-4 mb-6">
                         <a href="https://github.com/Sanskar-07-s" target="_blank" className="p-4 bg-cyan-400/5 border border-cyan-400/10 rounded-2xl hover:bg-cyan-400/10 hover:border-cyan-400/40 transition-all">
                            <GithubIcon size={24} />
                         </a>
                         <a href="https://www.linkedin.com/in/sanskar-dhat-951673382/?isSelfProfile=true" target="_blank" className="p-4 bg-cyan-400/5 border border-cyan-400/10 rounded-2xl hover:bg-cyan-400/10 hover:border-cyan-400/40 transition-all">
                            <LinkedinIcon size={24} />
                         </a>
                      </div>

                      <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                      >
                        <h3 className="text-3xl font-bold mb-4 text-white">Let's <span className="text-cyan-400">Collaborate!</span></h3>
                        <p className="text-slate-400 text-lg leading-relaxed">
                          I am always open to discussing exciting projects, 
                          intelligent system architectures, and new opportunities in the AI space.
                        </p>
                      </motion.div>
                      
                      <div className="space-y-8">
                         <div className="flex items-center gap-6 group">
                            <div className="p-5 bg-cyan-400/5 border border-cyan-400/10 rounded-2xl group-hover:bg-cyan-400/10 group-hover:border-cyan-400/30 transition-all duration-500 shadow-[0_0_15px_rgba(0,242,255,0.05)] group-hover:shadow-[0_0_25px_rgba(0,242,255,0.15)]">
                               <Mail className="text-cyan-400" size={24} />
                            </div>
                            <div>
                               <label className="contact-label">EMAIL ADDRESS</label>
                               <p className="text-xl text-slate-200 font-medium">sanskardhat6@gmail.com</p>
                            </div>
                         </div>
                         <div className="flex items-center gap-6 group">
                            <div className="p-5 bg-cyan-400/5 border border-cyan-400/10 rounded-2xl group-hover:bg-cyan-400/10 group-hover:border-cyan-400/30 transition-all duration-500 shadow-[0_0_15px_rgba(0,242,255,0.05)] group-hover:shadow-[0_0_25px_rgba(0,242,255,0.15)]">
                               <MapPin className="text-cyan-400" size={24} />
                            </div>
                            <div>
                               <label className="contact-label">CURRENT LOCATION</label>
                               <p className="text-xl text-slate-200 font-medium">Kolhapur, Maharashtra, India</p>
                            </div>
                         </div>
                      </div>
                   </div>

                   {/* Contact Form */}
                   {state.succeeded ? (
                      <motion.div 
                         initial={{ opacity: 0, scale: 0.95 }}
                         animate={{ opacity: 1, scale: 1 }}
                         className="space-y-6 bg-cyan-400/[0.03] p-10 rounded-[2rem] border border-cyan-400/20 backdrop-blur-xl relative text-center flex flex-col items-center justify-center min-h-[400px]"
                      >
                         <div className="w-16 h-16 bg-cyan-400/10 border border-cyan-400/30 rounded-full flex items-center justify-center mb-6 animate-pulse">
                            <Bolt className="text-cyan-400" size={32} />
                         </div>
                         <h3 className="text-2xl font-mono text-cyan-400 tracking-wider">TRANSMISSION SUCCESSFUL //</h3>
                         <p className="text-slate-400 text-sm font-mono mt-2 max-w-sm">
                            Your message has been secure-routed to Sanskar. 
                            Expect a handshake response shortly.
                         </p>
                         
                         {/* Decorative accents */}
                         <div className="absolute -top-1 -left-1 w-6 h-6 border-t border-l border-cyan-400/20" />
                         <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b border-r border-cyan-400/20" />
                      </motion.div>
                   ) : (
                      <motion.form 
                         onSubmit={handleSubmit}
                         initial={{ opacity: 0, x: 30 }}
                         whileInView={{ opacity: 1, x: 0 }}
                         className="space-y-6 bg-cyan-400/[0.03] p-10 rounded-[2rem] border border-cyan-400/10 backdrop-blur-xl relative"
                      >
                         <div className="space-y-2">
                            <label className="contact-label">YOUR NAME</label>
                            <input 
                               type="text" 
                               name="name" 
                               placeholder="John Doe" 
                               className="contact-input" 
                               required 
                            />
                            <ValidationError 
                               prefix="Name" 
                               field="name" 
                               errors={state.errors} 
                               className="text-red-400 text-xs font-mono block mt-1"
                            />
                         </div>
                         <div className="space-y-2">
                            <label className="contact-label">YOUR EMAIL</label>
                            <input 
                               type="email" 
                               name="email" 
                               placeholder="john@example.com" 
                               className="contact-input" 
                               required 
                            />
                            <ValidationError 
                               prefix="Email" 
                               field="email" 
                               errors={state.errors} 
                               className="text-red-400 text-xs font-mono block mt-1"
                            />
                         </div>
                         <div className="space-y-2">
                            <label className="contact-label">YOUR MESSAGE</label>
                            <textarea 
                               name="message" 
                               placeholder="Tell me about your project..." 
                               rows="4" 
                               className="contact-input resize-none" 
                               required 
                            ></textarea>
                            <ValidationError 
                               prefix="Message" 
                               field="message" 
                               errors={state.errors} 
                               className="text-red-400 text-xs font-mono block mt-1"
                            />
                         </div>
                         <button 
                            type="submit" 
                            disabled={state.submitting} 
                            className="tactical-btn w-full justify-center py-5 text-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                         >
                            {state.submitting ? 'TRANSMITTING...' : 'Send Message'} 
                            {!state.submitting && <ArrowRight size={20} className="ml-2" />}
                         </button>
                         
                         {/* Decorative accents */}
                         <div className="absolute -top-1 -left-1 w-6 h-6 border-t border-l border-cyan-400/20" />
                         <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b border-r border-cyan-400/20" />
                      </motion.form>
                   )}
                </div>
                
                <p className="text-slate-500 font-mono text-[10px] tracking-[0.3em] mt-32 text-center uppercase relative z-10 text-white">
                   © 2026 SANSKAR // SYSTEM PROTOCOL ACTIVATED
                </p>
              </section>

            </main>

            {/* Modals */}
            <Modal isOpen={!!selectedProject} onClose={() => setSelectedProject(null)}>
               {selectedProject && (
                 <div>
                    <img src={selectedProject.img} className="w-full h-64 object-cover rounded-2xl mb-6 border border-cyan-400/20" alt="" />
                    <h2 className="text-3xl font-bold text-cyan-400 mb-4">{selectedProject.title}</h2>
                    <p className="text-slate-300 mb-6">{selectedProject.desc}</p>
                    <div className="grid grid-cols-2 gap-8 mb-8">
                       <div>
                          <h4 className="text-cyan-400 text-xs font-mono uppercase tracking-widest mb-3">Key Features</h4>
                          <ul className="space-y-2">
                             {selectedProject.features.map(f => (
                               <li key={f} className="text-sm text-slate-400 flex items-center gap-2">
                                  <div className="w-1 h-1 bg-cyan-400 rounded-full" /> {f}
                               </li>
                             ))}
                          </ul>
                       </div>
                       <div>
                          <h4 className="text-cyan-400 text-xs font-mono uppercase tracking-widest mb-3">Tech Stack</h4>
                          <div className="flex flex-wrap gap-2">
                             {selectedProject.tech.map(t => <span key={t} className="tag">{t}</span>)}
                          </div>
                       </div>
                    </div>
                    {selectedProject.link !== "#" && (
                       <a href={selectedProject.link} target="_blank" className="tactical-btn w-full justify-center py-3 text-base">
                          Access Live Environment <ExternalLink size={18} />
                       </a>
                    )}
                 </div>
               )}
            </Modal>

            <Modal isOpen={!!selectedCert} onClose={() => setSelectedCert(null)}>
               {selectedCert && (
                 <div className="text-center">
                    <div className="relative mb-6 group cursor-zoom-in">
                       <img src={selectedCert.img} className="w-full rounded-2xl border border-cyan-400/30" alt="" />
                       <div className="absolute inset-0 bg-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <ExternalLink size={40} className="text-white drop-shadow-lg" />
                       </div>
                    </div>
                    <h2 className="text-2xl font-bold mb-2">{selectedCert.title}</h2>
                    <p className="text-cyan-400 text-sm font-mono mb-4">{selectedCert.org}</p>
                    <p className="text-slate-400 text-sm leading-relaxed">{selectedCert.desc}</p>
                 </div>
               )}
            </Modal>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

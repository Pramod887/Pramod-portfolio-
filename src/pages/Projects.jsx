import React from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'

const PROJECTS = [
  {
    title: '🏠 RENTEX The real estate website',
    desc: 'A real estate website for browsing, renting, and purchasing homes, PGs, and apartments online. The platform is designed to simplify property discovery and help sellers list properties in line with the applicable terms and conditions.',
    ss: '/rentex.jpeg', // ✅ Updated Path
    tech: ['Python', 'Php', 'MySql', 'Html', 'Css', 'Javascript'],
    live: '#',
    code: 'https://github.com/Pramod887'
  },
  {
    title: '⚡ Quick Commerce Website',
    desc: 'An online commerce platform concept for ordering medicines, food, groceries, and other products. It is designed to make shopping more convenient and lets sellers list products in line with the applicable terms and conditions.',
    ss: '/qk.png', // ✅ Updated Path
    tech: ['Python', 'Php', 'MySql', 'Html', 'Css', 'Javascript'],
    live: '',
    code: ''
  },
  {
    title: '🤖 AI-Powered Social Media Platform',
    desc: 'This project focuses on building an AI-powered social media app that allows users to share photos with auto-generated captions, smart filters, and chatbot support. It saves time, boosts creativity, and ensures an engaging experience. Users and creators follow all terms and conditions while using the platform.',
    ss: '/ai.webp', // ✅ Updated Path
    tech: ['Java', 'XML', 'Firebase'],
    live: '#',
    code: ''
  },
  {
    title: '💼 Portfolio Website',
    desc: 'A modern and responsive portfolio built with React and Framer Motion, showcasing projects, skills, and achievements with smooth animations and interactive UI.',
    ss: '/ProfileX.png',
    tech: ['React', 'Framer Motion', 'Tailwind CSS'],
    live: 'https://pramod887.github.io/',
    code: ''
  },
  {
    title: '📄 Resume Builder',
    desc: 'An intelligent resume builder powered by Python Flask that allows users to input their personal details, education, experience, and skills. The system automatically generates a professional, well-formatted resume in PDF format. This tool saves time and ensures a polished presentation for job applications.',
    ss: '/ai.webp',
    tech: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript', 'PDF Generation'],
    live: '#',
    code: 'https://github.com/Pramod887'
  },
  
  {
    title: '👟 Nike Shoes Collection',
    desc: 'A modern Nike shoes landing page built with HTML, CSS, and JavaScript, showcasing premium shoes with direct links to purchase on the official Nike site.',
    ss: '/gallery/project7.svg',
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://nike-shoesm.netlify.app/',
    code: 'https://github.com/Pramod887/Shoes-website-.git'
  },
  {
    title: '🍬 Sweet Shop Management System',
    desc: 'Full-stack FastAPI + React app for managing sweet shop operations with JWT auth, inventory handling, role-based access, and purchase/restock workflows.',
    ss: '/Docuchat.png',
    tech: ['FastAPI', 'React', 'Vite', 'SQLAlchemy', 'SQLite', 'JWT'],
    live: '#',
    code: 'https://github.com/Pramod887/sweet-shop-management-system.git'
  },
  {
    title: '📦 Commodities Management System',
    desc: 'Frontend-only React + Vite app with mocked role-based auth, protected routes, manager dashboard, product CRUD, and light/dark mode using local state.',
    ss: '/gallery/project4.svg',
    tech: ['React', 'Vite', 'CSS'],
    live: 'https://commodities-management.netlify.app/',
    code: 'https://github.com/Pramod887/Commodities-Management.git'
  },
]

export default function Projects() {
  return (
    <motion.section
      className="container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      id="projects"
    >
      <style>
        {`
          .project-desc-scroll::-webkit-scrollbar {
            width: 6px;
          }
          .project-desc-scroll::-webkit-scrollbar-track {
            background: rgba(255,255,255,0.05);
            border-radius: 10px;
          }
          .project-desc-scroll::-webkit-scrollbar-thumb {
            background: rgba(0,255,255,0.3);
            border-radius: 10px;
          }
          .project-desc-scroll::-webkit-scrollbar-thumb:hover {
            background: rgba(0,255,255,0.5);
          }
        `}
      </style>

      <div
        className="card"
        style={{
          background: 'rgba(255,255,255,0.03)',
          borderRadius: 16,
          padding: 30,
        }}
      >
        <motion.h2
          className="text-4xl font-semibold text-cyan-400 mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          🚀 Projects
        </motion.h2>

        <p className="text-gray-400 mb-10">
          A selection of academic and personal projects spanning web development, applications, and UI design.
        </p>

        <div
          className="projects-grid"
          style={{
            display: 'grid',
            gap: 24,
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          }}
        >
          {PROJECTS.map((p, idx) => (
            <motion.div
              key={idx}
              className="project-card"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
              whileHover={{ scale: 1.03 }}
              viewport={{ once: true }}
              style={{
                background:
                  'linear-gradient(145deg, rgba(20,20,20,0.9), rgba(10,10,10,0.9))',
                border: '1px solid rgba(0,255,255,0.1)',
                borderRadius: 16,
                padding: 16,
                overflow: 'hidden',
                boxShadow: '0 0 20px rgba(0,255,255,0.08)',
              }}
            >
              <motion.div
                className="ss"
                whileHover={{ scale: 1.05 }}
                style={{ borderRadius: 12, overflow: 'hidden' }}
              >
                <img
                  src={p.ss}
                  alt={p.title}
                  style={{
                    width: '100%',
                    height: '200px',
                    objectFit: 'cover',
                    borderRadius: 12,
                  }}
                />
              </motion.div>

              <div style={{ marginTop: 12 }}>
                <h3
                  style={{
                    fontSize: 18,
                    color: '#0ea5e9',
                    marginBottom: 6,
                  }}
                >
                  {p.title}
                </h3>
                <p
                  className="project-desc-scroll"
                  style={{
                    fontSize: 14,
                    color: '#bbb',
                    marginBottom: 8,
                    lineHeight: 1.6,
                    maxHeight: '80px',
                    overflowY: 'auto',
                    paddingRight: '8px',
                    textAlign: 'justify',
                  }}
                >
                  {p.desc}
                </p>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 6,
                    marginBottom: 10,
                  }}
                >
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        background: 'rgba(0,255,255,0.05)',
                        border: '1px solid rgba(0,255,255,0.1)',
                        padding: '3px 8px',
                        borderRadius: 6,
                        fontSize: 12,
                        color: '#aaf',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    gap: 10,
                  }}
                >
                  {p.code && p.code !== '#' && (
                    <motion.a
                      href={p.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                      whileHover={{ scale: 1.08 }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 5,
                        background: 'rgba(255,255,255,0.05)',
                        color: '#0ea5e9',
                        padding: '6px 12px',
                        borderRadius: 8,
                        fontSize: 13,
                        border: '1px solid rgba(0,255,255,0.1)',
                        textDecoration: 'none',
                      }}
                    >
                      <Github size={14} /> Code
                    </motion.a>
                  )}
                  {p.live && p.live !== '#' && (
                    <motion.a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                      whileHover={{ scale: 1.08 }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 5,
                        background:
                          'linear-gradient(90deg, #06b6d4, #0891b2)',
                        color: '#fff',
                        padding: '6px 12px',
                        borderRadius: 8,
                        fontSize: 13,
                        textDecoration: 'none',
                      }}
                    >
                      <ExternalLink size={14} /> Live
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

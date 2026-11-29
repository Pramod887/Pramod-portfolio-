import React from 'react';
import { motion } from 'framer-motion';
import {
  FaUniversity,
  FaSchool,
  FaGraduationCap,
} from 'react-icons/fa';

const AboutMe = () => {
  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(circle at top, #0d0d0d, #000)',
        color: 'white',
        padding: '3rem 1rem',
      }}
    >
      {/* --- About Me, Experience + Education Section --- */}
      <motion.div
        className="about-content"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        style={{
          width: '100%',
          maxWidth: '1100px',
          textAlign: 'left',
          marginTop: '1rem',
          lineHeight: 1.8,
          background: 'rgba(255,255,255,0.04)',
          padding: '3rem 3.5rem',
          borderRadius: '18px',
          boxShadow: '0 0 25px rgba(0,255,200,0.08)',
          backdropFilter: 'blur(10px)',
        }}
      >
        {/* --- Header --- */}
        <h2
          style={{
            fontSize: '1.9rem',
            marginBottom: '1.2rem',
            background:
              'linear-gradient(90deg, var(--accent), var(--accent-2))',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
          }}
        >
          About Me
        </h2>

        {/* --- Description --- */}
        <p
          style={{
            fontSize: '1.1rem',
            color: 'rgba(255,255,255,0.85)',
            marginBottom: '1rem',
          }}
        >
          I’m <strong>Pramod Kumar M</strong>, a <strong>Front-End Developer at
          Indegene</strong> with a Master of Computer Applications background
          and a strong interest in web development. I enjoy creating responsive,
          user-friendly interfaces using HTML, CSS, and JavaScript.
        </p>

        <p
          style={{
            fontSize: '1.1rem',
            color: 'rgba(255,255,255,0.8)',
            marginBottom: '1rem',
          }}
        >
          My development journey began with academic projects and personal web
          applications, where I discovered an interest in building practical
          digital solutions. I’m now gaining professional front-end experience
          while continuing to learn and improve my development skills.
        </p>

        <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.8)' }}>
          I’m passionate about clean UI design, responsive layouts,
          problem-solving, and building meaningful web experiences.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          style={{ marginTop: '3rem' }}
        >
          <h3
            style={{
              fontSize: '1.6rem',
              marginBottom: '1.5rem',
              background:
                'linear-gradient(90deg, var(--accent), var(--accent-2))',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Professional Experience
          </h3>

          <motion.div
            whileHover={{
              scale: 1.01,
              boxShadow: '0 0 25px rgba(0,255,200,0.15)',
            }}
            transition={{ duration: 0.3 }}
            style={{
              background: 'rgba(255,255,255,0.05)',
              borderRadius: '14px',
              padding: '1.5rem 2rem',
              border: '1px solid rgba(0,255,200,0.2)',
              boxShadow: '0 0 15px rgba(0,255,200,0.05)',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '1.2rem',
            }}
          >
            <img
              src="/indegene.png"
              alt="Indegene logo"
              style={{
                width: '64px',
                height: '64px',
                objectFit: 'contain',
                flexShrink: 0,
                borderRadius: '10px',
                background: '#fff',
                padding: '6px',
              }}
            />
            <div>
              <h4 style={{ color: 'var(--accent-2)', margin: '0 0 0.4rem' }}>
                Front-End Developer
              </h4>
              <p style={{ margin: '0 0 0.25rem', color: 'rgba(255,255,255,0.9)' }}>
                <strong>Indegene</strong> · Bengaluru, Karnataka, India
              </p>
              <p style={{ margin: '0 0 1rem', color: 'rgba(255,255,255,0.7)' }}>
                February 2026 – Present
              </p>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: '1.2rem',
                  color: 'rgba(255,255,255,0.8)',
                  lineHeight: 1.8,
                }}
              >
                <li>Developing and maintaining responsive web interfaces.</li>
                <li>Building structured, visually consistent pages with HTML5 and CSS3.</li>
                <li>Implementing frontend UI requirements from design specifications.</li>
                <li>Debugging UI issues and improving responsiveness and cross-browser compatibility.</li>
                <li>Collaborating with team members to complete development tasks.</li>
              </ul>
              <p style={{ margin: '1rem 0 0', color: 'rgba(255,255,255,0.75)' }}>
                <strong>Technologies:</strong> HTML5, CSS3, JavaScript, Git, GitHub
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* --- Education Section --- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          style={{ marginTop: '3rem' }}
        >
          <h3
            style={{
              fontSize: '1.6rem',
              marginBottom: '1.5rem',
              background:
                'linear-gradient(90deg, var(--accent), var(--accent-2))',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Education
          </h3>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.2rem',
            }}
          >
            {/* --- MCA --- */}
            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: '0 0 25px rgba(0,255,200,0.15)',
              }}
              transition={{ duration: 0.3 }}
              style={{
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '14px',
                padding: '1.5rem 2rem',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 0 15px rgba(0,255,200,0.05)',
                display: 'flex',
                alignItems: 'center',
                gap: '1.2rem',
              }}
            >
              <FaUniversity size={40} color="var(--accent)" />
              <div>
                <h4
                  style={{
                    color: 'var(--accent)',
                    marginBottom: '0.4rem',
                    fontSize: '1.25rem',
                  }}
                >
                  MCA - Master of Computer Applications
                </h4>
                <p
                  style={{
                    color: 'rgba(255,255,255,0.85)',
                    marginBottom: '0.2rem',
                  }}
                >
                  <strong>
                    Bapuji Institute of Engineering and Technology
                  </strong>{' '}
                  — Davangere
                </p>
                <p style={{ color: 'rgba(255,255,255,0.7)' }}>
                  GPA: 7.1 | 2023 – 2025
                </p>
              </div>
            </motion.div>

            {/* --- BCA --- */}
            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: '0 0 25px rgba(0,255,200,0.15)',
              }}
              transition={{ duration: 0.3 }}
              style={{
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '14px',
                padding: '1.5rem 2rem',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 0 15px rgba(0,255,200,0.05)',
                display: 'flex',
                alignItems: 'center',
                gap: '1.2rem',
              }}
            >
              <FaGraduationCap size={38} color="var(--accent)" />
              <div>
                <h4
                  style={{
                    color: 'var(--accent)',
                    marginBottom: '0.4rem',
                    fontSize: '1.25rem',
                  }}
                >
                  BCA - Bachelor of Computer Application
                </h4>
                <p
                  style={{
                    color: 'rgba(255,255,255,0.85)',
                    marginBottom: '0.2rem',
                  }}
                >
                  <strong>Mangalore University</strong>
                </p>
                <p style={{ color: 'rgba(255,255,255,0.7)' }}>
                  CGPA: 7.2 | 2020 – 2023
                </p>
              </div>
            </motion.div>

            {/* --- 12th --- */}
            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: '0 0 25px rgba(0,255,200,0.15)',
              }}
              transition={{ duration: 0.3 }}
              style={{
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '14px',
                padding: '1.5rem 2rem',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 0 15px rgba(0,255,200,0.05)',
                display: 'flex',
                alignItems: 'center',
                gap: '1.2rem',
              }}
            >
              <FaSchool size={36} color="var(--accent)" />
              <div>
                <h4
                  style={{
                    color: 'var(--accent)',
                    marginBottom: '0.4rem',
                    fontSize: '1.25rem',
                  }}
                >
                  12th Board — Pre-University Board
                </h4>
                <p
                  style={{
                    color: 'rgba(255,255,255,0.85)',
                    marginBottom: '0.2rem',
                  }}
                >
                  <strong>Karnataka Board</strong>
                </p>
                <p style={{ color: 'rgba(255,255,255,0.7)' }}>
                  Percentage: 53% | 2018 – 2020
                </p>
              </div>
            </motion.div>

            {/* --- 10th --- */}
            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: '0 0 25px rgba(0,255,200,0.15)',
              }}
              transition={{ duration: 0.3 }}
              style={{
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '14px',
                padding: '1.5rem 2rem',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 0 15px rgba(0,255,200,0.05)',
                display: 'flex',
                alignItems: 'center',
                gap: '1.2rem',
              }}
            >
              <FaSchool size={36} color="var(--accent)" />
              <div>
                <h4
                  style={{
                    color: 'var(--accent)',
                    marginBottom: '0.4rem',
                    fontSize: '1.25rem',
                  }}
                >
                  10th Board — Secondary School Certificate
                </h4>
                <p
                  style={{
                    color: 'rgba(255,255,255,0.85)',
                    marginBottom: '0.2rem',
                  }}
                >
                  <strong>Karnataka Board</strong>
                </p>
                <p style={{ color: 'rgba(255,255,255,0.7)' }}>
                  Percentage: 79% | Completed in 2018
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AboutMe;

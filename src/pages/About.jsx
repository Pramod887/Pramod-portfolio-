import React from 'react';
import { motion } from 'framer-motion';
import {
  FaUniversity,
  FaSchool,
  FaGraduationCap,
} from 'react-icons/fa';

const AboutMe = () => {
  return (
    <div className="about-section">
      {/* --- About Me, Experience + Education Section --- */}
      <motion.div
        className="about-content"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        {/* --- Header --- */}
        <h2 className="about-title">
          About Me
        </h2>

        {/* --- Description --- */}
        <p className="about-description">
          I’m <strong>Pramod Kumar M</strong>, a <strong>Web Developer at
          Indegene</strong> with a Master of Computer Applications background
          and a strong interest in web development. I enjoy creating responsive,
          user-friendly interfaces using HTML, CSS, JavaScript and React.js.
        </p>

        <p className="about-description">
          My development journey began with academic projects and personal web
          applications, where I discovered an interest in building practical
          digital solutions. I’m now gaining professional web development experience
          while continuing to learn and improve my development skills.
        </p>

        <p className="about-description">
          I’m passionate about clean UI design, responsive layouts,
          problem-solving, and building meaningful web experiences.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="about-block"
        >
          <h3 className="about-subtitle">
            Professional Experience
          </h3>

          <motion.div
            className="about-card experience-card"
            whileHover={{
              scale: 1.01,
              boxShadow: '0 0 25px rgba(0,255,200,0.15)',
            }}
            transition={{ duration: 0.3 }}
          >
            <img
              className="experience-logo"
              src="/indegene.png"
              alt="Indegene logo"
            />
            <div className="experience-details">
              <h4 className="experience-role">
                Web Developer
              </h4>
              <p className="experience-meta">
                <strong>Indegene</strong> · Bengaluru, Karnataka, India
              </p>
              <p className="experience-date">
                February 2026 – Present
              </p>
              <ul className="experience-responsibilities">
                <li>Developing and maintaining responsive web interfaces.</li>
                <li>Building structured, visually consistent pages with HTML5 and CSS3.</li>
                <li>Implementing frontend UI requirements from design specifications.</li>
                <li>Debugging UI issues and improving responsiveness and cross-browser compatibility.</li>
                <li>Collaborating with team members to complete development tasks.</li>
              </ul>
              <p className="experience-technologies">
                <strong>Technologies:</strong> HTML5, CSS3, JavaScript, React.js, Git, GitHub
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* --- Education Section --- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="about-block"
        >
          <h3 className="about-subtitle">
            Education
          </h3>

          <div className="education-list">
            {/* --- MCA --- */}
            <motion.div
              className="about-card education-card"
              whileHover={{
                scale: 1.02,
                boxShadow: '0 0 25px rgba(0,255,200,0.15)',
              }}
              transition={{ duration: 0.3 }}
            >
              <FaUniversity size={40} color="var(--accent)" />
              <div className="education-details">
                <h4 className="education-title">
                  MCA - Master of Computer Applications
                </h4>
                <p className="education-institution">
                  <strong>
                    Bapuji Institute of Engineering and Technology
                  </strong>{' '}
                  — Davangere
                </p>
                <p className="education-result">
                  GPA: 8.3 | 2023 – 2025
                </p>
              </div>
            </motion.div>

            {/* --- BCA --- */}
            <motion.div
              className="about-card education-card"
              whileHover={{
                scale: 1.02,
                boxShadow: '0 0 25px rgba(0,255,200,0.15)',
              }}
              transition={{ duration: 0.3 }}
            >
              <FaGraduationCap size={38} color="var(--accent)" />
              <div className="education-details">
                <h4 className="education-title">
                  BCA - Bachelor of Computer Application
                </h4>
                <p className="education-institution">
                  <strong>Mangalore University</strong>
                </p>
                <p className="education-result">
                  CGPA: 7.2 | 2020 – 2023
                </p>
              </div>
            </motion.div>

            {/* --- 12th --- */}
            <motion.div
              className="about-card education-card"
              whileHover={{
                scale: 1.02,
                boxShadow: '0 0 25px rgba(0,255,200,0.15)',
              }}
              transition={{ duration: 0.3 }}
            >
              <FaSchool size={36} color="var(--accent)" />
              <div className="education-details">
                <h4 className="education-title">
                  12th Board — Pre-University Board
                </h4>
                <p className="education-institution">
                  <strong>Karnataka Board</strong>
                </p>
                <p className="education-result">
                  Percentage: 53% | 2018 – 2020
                </p>
              </div>
            </motion.div>

            {/* --- 10th --- */}
            <motion.div
              className="about-card education-card"
              whileHover={{
                scale: 1.02,
                boxShadow: '0 0 25px rgba(0,255,200,0.15)',
              }}
              transition={{ duration: 0.3 }}
            >
              <FaSchool size={36} color="var(--accent)" />
              <div className="education-details">
                <h4 className="education-title">
                  10th Board — Secondary School Certificate
                </h4>
                <p className="education-institution">
                  <strong>Karnataka Board</strong>
                </p>
                <p className="education-result">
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

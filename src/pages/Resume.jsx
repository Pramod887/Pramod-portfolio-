import React from "react";
import { motion } from "framer-motion";

export default function Resume() {
  return (
    <section className="container" style={{ padding: "60px 0" }}>
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          background: "#0b0b0b",
          borderRadius: 16,
          padding: "40px 30px",
          color: "#e5e5e5",
          boxShadow: "0 0 25px rgba(0, 153, 255, 0.1)",
        }}
      >
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ fontSize: 28, color: "#00b4ff", marginBottom: 12 }}
        >
          📄 Resume
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{ color: "#aaa", marginBottom: 25 }}
        >
          A quick glance at my journey.
        </motion.p>

        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: 20,
            background: "rgba(255,255,255,0.03)",
            padding: "24px 20px",
            borderRadius: 12,
          }}
        >
          <div>
            <h3 style={{ fontSize: 24, color: "#00b4ff", marginBottom: 4 }}>
              👨‍💻 Pramod Kumar M
            </h3>
            <p style={{ marginTop: 10, fontSize: 15, color: "#ccc" }}>
              Front-End Developer at Indegene | MCA Graduate
            </p>
            <p style={{ margin: "4px 0", fontSize: 14, color: "#aaa" }}>
              📍 Bengaluru, Karnataka, India
            </p>
            <p style={{ margin: "4px 0", fontSize: 14, color: "#aaa" }}>
              ✉️ pr75090@gmail.com | 📞 +91 8105021332
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            style={{
              background: "linear-gradient(135deg, #00b4ff44, #0b0b0b)",
              borderRadius: 12,
              padding: "14px 20px",
              border: "1px solid rgba(255,255,255,0.1)",
              maxWidth: 360,
              fontSize: 14,
              lineHeight: 1.6,
            }}
          >
            <strong style={{ color: "#00b4ff" }}>Professional Summary:</strong>
            <p style={{ marginTop: 6, color: "#ccc" }}>
              Front-End Developer at Indegene and MCA graduate passionate about
              building responsive, user-friendly web interfaces. Experienced in
              academic and personal projects, with a focus on HTML, CSS,
              JavaScript, and clean UI implementation.
            </p>
          </motion.div>
        </motion.div>

        {/* Professional Experience */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{
            marginTop: 32,
            border: "1px solid rgba(0,180,255,0.2)",
            borderRadius: 12,
            padding: "20px 24px",
            background: "rgba(255,255,255,0.03)",
          }}
        >
          <h4 style={{ fontSize: 20, color: "#00b4ff", marginBottom: 12 }}>
            Professional Experience
          </h4>
          <h5 style={{ fontSize: 17, color: "#e5e5e5", margin: "0 0 6px" }}>
            Front-End Developer · Indegene
          </h5>
          <p style={{ color: "#aaa", margin: "0 0 12px" }}>
            Bengaluru, Karnataka, India · February 2026 – Present
          </p>
          <ul style={{ margin: 0, paddingLeft: 20, color: "#ccc", lineHeight: 1.8 }}>
            <li>Developing and maintaining responsive web interfaces.</li>
            <li>Creating structured, visually consistent pages with HTML5 and CSS3.</li>
            <li>Implementing frontend UI requirements from design specifications.</li>
            <li>Debugging UI issues and improving responsiveness and cross-browser compatibility.</li>
            <li>Collaborating with team members to complete development tasks.</li>
          </ul>
          <p style={{ color: "#aaa", marginBottom: 0 }}>
            <strong style={{ color: "#ccc" }}>Technologies:</strong> HTML5, CSS3,
            JavaScript, Git, GitHub
          </p>
        </motion.div>

        {/* Education Section with Border Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{
            marginTop: 40,
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 12,
            padding: "20px 24px",
            background: "rgba(255,255,255,0.03)",
          }}
        >
          <h4 style={{ fontSize: 20, color: "#00b4ff", marginBottom: 12 }}>
            🎓 Education
          </h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: 1.8 }}>
            <li>
              <strong> MCA - Master of Computer Applications </strong>
              (Bapuji Institute of Engineering and Technology, Davangere), 2023–2025 <br />
              <span style={{ color: "#aaa" }}>GPA: 7.1</span>
            </li>
            <li style={{ marginTop: 8 }}>
              <strong>BCA - Bachelor of Computer Applications</strong> (Mangalore University, 2020–2023) <br />
              <span style={{ color: "#aaa" }}>CGPA: 7.2</span>
            </li>
            <li style={{ marginTop: 8 }}>
              <strong>12th Board — Pre University Board </strong> (Karnataka Board, 2018-2020)
              <br />
              <span style={{ color: "#aaa" }}>Percentage: 53%</span>
            </li>
            <li style={{ marginTop: 8 }}>
              <strong>10th Board — Secondary School Certificate</strong> (Karnataka Board, 2018)
              <br />
              <span style={{ color: "#aaa" }}>Percentage: 79%</span>
            </li>
          </ul>
        </motion.div>

        {/* Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          style={{ marginTop: 40 }}
        >
          <h4 style={{ fontSize: 20, color: "#00b4ff", marginBottom: 12 }}>💼 Projects</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: 1.8 }}>
            <li>1️⃣ Rentex - The real estate website</li>
            <li>2️⃣ Quick commerce website </li>
            <li>3️⃣ AI-Powered Social Media App </li>
            <li>4️⃣ Portfolio Website</li>
          </ul>
        </motion.div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          style={{ marginTop: 40 }}
        >
          <h4 style={{ fontSize: 20, color: "#00b4ff", marginBottom: 12 }}>⚙️ Skills</h4>
          {[
            ["Frontend", "HTML5, CSS3, JavaScript, Responsive Web Design, Bootstrap"],
            ["Programming Languages", "Java, Python, C++"],
            ["Database", "MySQL, Firebase"],
            ["Tools", "Git, GitHub, VS Code, Android Studio"],
            ["Learning / Exploring", "React.js, TypeScript, Next.js"],
          ].map(([category, skills]) => (
            <p key={category} style={{ color: "#ccc", margin: "8px 0" }}>
              <strong style={{ color: "#00b4ff" }}>{category}:</strong> {skills}
            </p>
          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 30,
            marginTop: 40,
          }}
        >
          {[
            { name: "🏆 HackerRank", link: "https://www.hackerrank.com/profile/pr75090" },
            { name: "💻 GitHub", link: "https://github.com/Pramod887" },
            { name: "💼 LinkedIn", link: "https://www.linkedin.com/in/pramod-kumar-m-b8a1a4343/" },
          ].map((site) => (
            <motion.a
              key={site.name}
              href={site.link}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.1, color: "#00b4ff" }}
              style={{
                color: "#ccc",
                textDecoration: "none",
                fontSize: 15,
                fontWeight: 500,
              }}
            >
              {site.name}
            </motion.a>
          ))}
        </motion.div>

        {/* PDF Viewer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          style={{
            marginTop: 50,
            borderRadius: 12,
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <iframe
            src="/resume.pdf"
            title="Pramod Kumar M Resume"
            style={{
              width: "100%",
              height: "650px",
              border: "none",
              background: "#111",
            }}
          />
        </motion.div>

        {/* Download Button */}
        <motion.a
          href="/resume.pdf"
          download
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            display: "inline-block",
            marginTop: 20,
            background: "#00b4ff",
            color: "#fff",
            padding: "10px 22px",
            borderRadius: 8,
            textDecoration: "none",
            fontWeight: 500,
            letterSpacing: 0.3,
          }}
        >
          ⬇️ Download My Resume
        </motion.a>


      </motion.div>
    </section>
  );
}

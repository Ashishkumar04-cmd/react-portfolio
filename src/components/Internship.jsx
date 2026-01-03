import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"

const internships = [
  {
    role: "Frontend Intern",
    company: "Startup Studio",
    period: "Jan 2024 – Mar 2024",
    impact: 30,
    users: 200,
    commits: 24,
    skills: ["React", "UI/UX", "Performance", "Git"],
    points: [
      "Converted Figma to pixel-perfect React UI",
      "Improved load time & responsiveness",
      "Collaborated via GitHub PR workflow",
    ],
  },
  {
    role: "Campus Ambassador",
    company: "IIT Mumbai",
    period: "Jun 2024 – Aug 2024",
    impact: 40,
    users: 500,
    commits: 15,
    skills: ["Leadership", "Marketing", "Communication"],
    points: [
      "Led technical events & workshops",
      "Increased brand presence on campus",
      "Worked with cross-functional teams",
    ],
  },
]

export default function Internships() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref })
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  return (
    <section id="internships" ref={ref}>
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        Internship Journey
      </motion.h2>

      <div className="internship-timeline">
        <div className="timeline-line">
          <motion.div className="timeline-progress" style={{ height: lineHeight }} />
        </div>

        <div className="timeline-content">
          {internships.map((item, i) => (
            <motion.div
              key={i}
              className="timeline-card"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
            >
              <h3>{item.role}</h3>
              <span className="company">{item.company}</span>
              <p className="period">{item.period}</p>

              <div className="stats">
                <div>🚀 +{item.impact}% Impact</div>
                <div>👥 {item.users}+ Users</div>
                <div>💻 {item.commits}+ Commits</div>
              </div>

              <ul>
                {item.points.map((p, idx) => (
                  <li key={idx}>✓ {p}</li>
                ))}
              </ul>

              <div className="skill-tags">
                {item.skills.map((s, idx) => (
                  <span key={idx}>{s}</span>
                ))}
              </div>

              <div className="intern-actions">
                <button className="ghost-btn">View Project</button>
                <button className="ghost-btn">Certificate</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

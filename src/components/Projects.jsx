import { motion } from "framer-motion"

const projects = [
  {
    title: "CollegeConnect",
    type: "Full-Stack",
    desc: "College management & recruitment platform.",
    tech: ["Java", "JSP", "MySQL"],
    img: "/projects/college.png",
  },
  {
    title: "Student Dashboard",
    type: "Web App",
    desc: "Interactive dashboard for students & applications.",
    tech: ["HTML", "CSS", "JavaScript"],
    img: "/projects/dashboard.png",
  },
  {
    title: "React Portfolio",
    type: "Frontend",
    desc: "High-end animated portfolio inspired by Wix Studio.",
    tech: ["React", "Vite", "Framer Motion"],
    img: "/projects/portfolio.png",
  },
  {
    title: "AI Cyber Threat Mapper",
    type: "AI / Security",
    desc: "AI-based cybercriminal intelligence system.",
    tech: ["AI", "NLP", "OSINT"],
    img: "/projects/ai.png",
  },
]

export default function Projects() {
  return (
    <section id="projects">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Featured Projects
      </motion.h2>

      <div className="projects-scroll">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            className="project-card-ultimate"
            whileHover={{ scale: 1.06 }}
            transition={{ type: "spring", stiffness: 180 }}
          >
            <div
              className="project-bg"
              style={{ backgroundImage: `url(${p.img})` }}
            />

            <div className="project-overlay">
              <span className="project-type">{p.type}</span>

              <h3>{p.title}</h3>
              <p>{p.desc}</p>

              <div className="project-tech">
                {p.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              <div className="project-actions">
                <button>Live</button>
                <button className="ghost">GitHub</button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

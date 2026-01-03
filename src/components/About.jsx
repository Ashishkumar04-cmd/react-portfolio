import { motion } from "framer-motion"

const timeline = [
  {
    year: "2023",
    title: "Engineering Journey Started",
    desc: "Electronics & Communication Engineering with a strong interest in technology."
  },
  {
    year: "2023",
    title: "Frontend Development",
    desc: "Started building responsive UIs using HTML, CSS, JavaScript & React."
  },
  {
    year: "2024",
    title: "Real World Projects",
    desc: "Built dashboards, full-stack systems & modern UI products."
  },
  {
    year: "2025",
    title: "Career Focus",
    desc: "Focused on scalable products, UI/UX excellence & performance."
  }
]

export default function About() {
  return (
    <section id="about">
      {/* TITLE */}
      <motion.h2
        className="about-title"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
      >
        About Me
      </motion.h2>

      {/* MAIN GRID */}
      <div className="about-layout">
        {/* LEFT STORY */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="about-text">
            I’m an <span>Electronics & Communication Engineering</span> student
            passionate about building <span>high-quality digital experiences</span>.
          </p>

          <p className="about-text">
            I specialize in <span>React</span>, <span>JavaScript</span>, and
            <span> modern UI/UX</span>, creating products that are not just
            visually appealing but also <span>fast, scalable, and intuitive</span>.
          </p>

          <p className="about-text">
            I believe great design is where <span>engineering meets creativity</span>.
            My goal is to solve real-world problems through clean architecture
            and thoughtful user experience.
          </p>

          {/* CTA */}
          <div className="about-cta">
            <a className="btn hero-btn" href="#projects">View Projects</a>
            <a className="btn ghost" href="/resume.pdf" download>
              Download CV
            </a>
          </div>
        </motion.div>

        {/* RIGHT STATS */}
        <motion.div
          className="about-stats"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        >
          <div>
            <h3>2+</h3>
            <p>Projects</p>
          </div>
          <div>
            <h3>1+</h3>
            <p>Core Tech</p>
          </div>
          <div>
            <h3>100%</h3>
            <p>Learning Driven</p>
          </div>
          <div>
            <h3>∞</h3>
            <p>Growth Mindset</p>
          </div>
        </motion.div>
      </div>

      {/* TIMELINE */}
      <div className="about-timeline">
        {timeline.map((item, i) => (
          <motion.div
            key={i}
            className="timeline-item"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
          >
            <span>{item.year}</span>
            <h4>{item.title}</h4>
            <p>{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

import { motion, useInView, useMotionValue, useTransform } from "framer-motion"
import { useRef, useState, useEffect } from "react"

const SKILLS = [
  { name: "React", level: 85, icon: "⚛️", category: "Frontend" },
  { name: "JavaScript", level: 80, icon: "🟨", category: "Frontend" },
  { name: "HTML & CSS", level: 90, icon: "🎨", category: "Frontend" },
  { name: "UI / UX", level: 70, icon: "🧠", category: "Design" },
  { name: "Java", level: 75, icon: "☕", category: "Backend" },
  { name: "Git & GitHub", level: 78, icon: "🔧", category: "Tools" },
]

function Counter({ value, active }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active) return
    let start = 0
    const interval = setInterval(() => {
      start += 1
      setCount(start)
      if (start >= value) clearInterval(interval)
    }, 12)
    return () => clearInterval(interval)
  }, [active, value])

  return <span>{count}%</span>
}

function SkillCard({ skill, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  // magnetic hover
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useTransform(y, [-40, 40], [10, -10])
  const rotateY = useTransform(x, [-40, 40], [-10, 10])

  function handleMove(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set(e.clientX - rect.left - rect.width / 2)
    y.set(e.clientY - rect.top - rect.height / 2)
  }

  function reset() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className="skill-card-ultimate"
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY }}
      initial={{ opacity: 0, y: 80 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08 }}
    >
      <div className="skill-top">
        <div className="skill-icon-pro">{skill.icon}</div>
        <div>
          <div className="skill-name-pro">{skill.name}</div>
          <div className="skill-cat">{skill.category}</div>
        </div>
        <div className="skill-percent-pro">
          <Counter value={skill.level} active={inView} />
        </div>
      </div>

      <div className="skill-bar-pro">
        <motion.div
          className="skill-fill-pro"
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1.5 }}
        />
      </div>

      <div className="skill-edge-glow" />
    </motion.div>
  )
}

export default function Skills() {
  const [filter, setFilter] = useState("All")

  const filtered =
    filter === "All"
      ? SKILLS
      : SKILLS.filter((s) => s.category === filter)

  return (
    <section id="skills">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Skills
      </motion.h2>

      {/* FILTER TABS */}
      <div className="skill-tabs">
        {["All", "Frontend", "Backend", "Design", "Tools"].map((tab) => (
          <button
            key={tab}
            className={filter === tab ? "active" : ""}
            onClick={() => setFilter(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="skills-grid-ultimate">
        {filtered.map((skill, i) => (
          <SkillCard key={skill.name} skill={skill} index={i} />
        ))}
      </div>
    </section>
  )
}

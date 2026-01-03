import {
  motion,
  useMotionValue,
  useTransform
} from "framer-motion"

import p1 from "../assets/p1.jpg"
import p2 from "../assets/p2.jpg"
import p3 from "../assets/p3.jpg"

export default function Hero() {

  /* ================= MOUSE TRACK ================= */
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useTransform(mouseY, [-150, 150], [12, -12])
  const rotateY = useTransform(mouseX, [-150, 150], [-12, 12])

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left - rect.width / 2)
    mouseY.set(e.clientY - rect.top - rect.height / 2)
  }

  return (
    <section
      className="hero-section"
      onMouseMove={handleMouseMove}
    >

      {/* ================= LEFT ================= */}
      <motion.div
        className="hero-text-advanced"
        initial={{ opacity: 0, y: 120 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >

        {/* 🔥 NAME – 3D MOVE */}
        <motion.h1
          className="hero-name"
          style={{ rotateX, rotateY }}
        >
          ASHISH <br /> KUMAR
        </motion.h1>

        {/* TITLE */}
        <motion.p
          className="hero-title-line"
          style={{
            x: useTransform(mouseX, [-150, 150], [-10, 10]),
            y: useTransform(mouseY, [-150, 150], [-6, 6])
          }}
        >
          Electronics & Communication Engineer
        </motion.p>

        <motion.p
          className="hero-sub-line"
          style={{
            x: useTransform(mouseX, [-150, 150], [-6, 6])
          }}
        >
          Web Developer • React • Modern UI
        </motion.p>

        {/* ================= BUTTONS ================= */}
        <div style={{ display: "flex", gap: "16px", marginTop: "40px" }}>

          {/* Explore */}
          <motion.a
            href="#projects"
            className="hero-cta"
            whileHover={{ scale: 1.08 }}
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
          >
            Explore My Work →
          </motion.a>

          {/* View Resume */}
          <motion.a
            href="/Ashish_Kumar_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-cta"
            whileHover={{ scale: 1.08 }}
          >
            View Resume 👀
          </motion.a>

          {/* Download Resume */}
          <motion.a
            href="/Ashish_Kumar_Resume.pdf"
            download
            className="hero-cta"
            whileHover={{ scale: 1.08 }}
          >
            Download Resume ⬇
          </motion.a>

        </div>

      </motion.div>

      {/* ================= RIGHT IMAGES ================= */}
      <motion.div
        className="hero-images-3d"
        style={{ rotateX, rotateY }}
      >
        <motion.img
          src={p3}
          className="img back"
          animate={{ y: [0, 18, 0] }}
          transition={{ repeat: Infinity, duration: 6 }}
        />

        <motion.img
          src={p1}
          className="img mid"
          animate={{ y: [0, -22, 0] }}
          transition={{ repeat: Infinity, duration: 5 }}
        />

        <motion.img
          src={p2}
          className="img front"
          animate={{ y: [0, 26, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
        />
      </motion.div>

    </section>
  )
}

import { motion } from "framer-motion"

export default function Contact() {

  const copyEmail = () => {
    navigator.clipboard.writeText("mrashishkumar0418@gmail.com")
    alert("Email copied!")
  }

  return (
    <section id="contact">
      <motion.div
        initial={{ opacity: 0, y: 120, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        viewport={{ once: true }}
        className="contact-glass"
      >
        {/* Glow */}
        <div className="contact-glow" />

        <h2>Let’s Connect</h2>

        <p className="contact-tagline">
          Internships • Freelance • Collaborations  
          <br />
          Let’s build products that matter.
        </p>

        {/* LINKS */}
        <div className="contact-links">

          <div onClick={copyEmail} className="contact-item">
            📧 mrashishkumar0418@gmail.com <span>(click to copy)</span>
          </div>

          <a className="contact-item" href="tel:+91XXXXXXXXXX">
            📞 Call Me
          </a>

          <a
            className="contact-item"
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
          >
            💬 WhatsApp Chat
          </a>

          <a
            className="contact-item"
            href="https://www.linkedin.com/in/ashishkumar348/"
            target="_blank"
          >
            💼 LinkedIn
          </a>

          <a
            className="contact-item"
            href="https://github.com/Ashishkumar348"
            target="_blank"
          >
            🧑‍💻 GitHub
          </a>

        </div>

        {/* BUTTONS */}
        <div className="contact-buttons">
          <a href="tel:+918969769348" className="btn call-btn">
            📞 Call Now
          </a>

          <a
            href="https://wa.me/918969769348"
            target="_blank"
            className="btn whatsapp-btn"
          >
            💬 WhatsApp
          </a>
        </div>
      </motion.div>
    </section>
  )
}

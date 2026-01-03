import { useEffect, useState } from "react"

const links = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Internships", href: "#internships" },
  { name: "Contact", href: "#contact" }
]

export default function Navbar() {
  const [active, setActive] = useState("")

  useEffect(() => {
    const handleScroll = () => {
      const sections = links.map(l =>
        document.querySelector(l.href)
      )

      sections.forEach((section, i) => {
        if (!section) return
        const top = section.getBoundingClientRect().top
        if (top <= 120 && top >= -300) {
          setActive(links[i].href)
        }
      })
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav className="navbar">
      <div className="nav-logo">Ashish Kumar</div>

      <div className="nav-links">
        {links.map(link => (
          <a
            key={link.href}
            href={link.href}
            className={`nav-link ${
              active === link.href ? "active" : ""
            }`}
          >
            {link.name}
            <span className="underline" />
          </a>
        ))}
      </div>
    </nav>
  )
}

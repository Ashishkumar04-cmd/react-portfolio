import express from "express"
import cors from "cors"

const app = express()

app.use(cors())
app.use(express.json())

// ✅ TEST ROUTE (VERY IMPORTANT)
app.get("/", (req, res) => {
  res.send("Backend is running 🚀")
})

// ✅ CHAT ROUTE
app.post("/chat", (req, res) => {
  const userMessage = req.body.message?.toLowerCase()

  let reply = "I can tell you about Ashish's skills, projects, internships, or resume 😊"

  if (userMessage.includes("skill")) {
    reply =
      "Ashish is skilled in React, JavaScript, HTML, CSS, Java, UI/UX design, and Git & GitHub."
  } 
  else if (userMessage.includes("project")) {
    reply =
      "Ashish has worked on CollegeConnect, Student Dashboard, React Portfolio, and an AI Cyber Threat Mapper."
  } 
  else if (userMessage.includes("intern")) {
    reply =
      "Ashish has internship experience as a Frontend Intern and Campus Ambassador."
  } 
  else if (userMessage.includes("resume")) {
    reply =
      "You can download Ashish's resume from the Resume button on this website."
  } 
  else if (userMessage.includes("contact")) {
    reply =
      "You can contact Ashish via email, WhatsApp, or LinkedIn from the Contact section."
  }

  res.json({ reply })
})

const PORT = 5000
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`)
})

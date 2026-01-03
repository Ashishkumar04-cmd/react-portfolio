import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hello! Ask me anything about Ashish 👋" }
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)

  const sendMessage = async (text = input) => {
    if (!text.trim() || loading) return

    const userMsg = text
    setInput("")
    setLoading(true)

    // user message add
    setMessages(prev => [...prev, { from: "user", text: userMsg }])

    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: userMsg })
      })

      if (!res.ok) throw new Error("Server error")

      const data = await res.json()

      setMessages(prev => [
        ...prev,
        { from: "bot", text: data.reply || "No reply received 🤖" }
      ])
    } catch (err) {
      setMessages(prev => [
        ...prev,
        { from: "bot", text: "⚠️ Server not responding. Is backend running?" }
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="robot-wrapper"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* 🤖 ROBOT ICON */}
      <motion.div
        className="robot-icon"
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        🤖
      </motion.div>

      {/* 💬 CHAT WINDOW */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="chatbot"
            initial={{ opacity: 0, x: 40, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.9 }}
            transition={{ duration: 0.25 }}
          >
            <div className="chatbot-header">
              Ask about Ashish 🚀
            </div>

            <div className="chatbox">
              {messages.map((m, i) => (
                <div key={i} className={`msg ${m.from}`}>
                  {m.text}
                </div>
              ))}
              {loading && (
                <div className="msg bot">Typing… 🤖</div>
              )}
            </div>

            {/* QUICK BUTTONS */}
            <div className="quick">
              {["Skills", "Projects", "Internships", "Resume"].map(q => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  disabled={loading}
                >
                  {q}
                </button>
              ))}
            </div>

            <div className="chat-input">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask something..."
                disabled={loading}
                onKeyDown={e => e.key === "Enter" && sendMessage()}
              />
            </div>

            <button
              className="send-btn"
              onClick={() => sendMessage()}
              disabled={loading}
            >
              {loading ? "..." : "Send"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

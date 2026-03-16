import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

const portfolioContext = `You are Dhaarini R's portfolio assistant. Answer questions about her background concisely.

Key facts:
- CS undergraduate at RMK College of Engineering and Technology, Chennai, India
- Co-Founder & CMO of YAPATI Creations (Kapaha Tharu) - a zero-investment cultural commerce startup
- YAPATI connects Indian diaspora with authentic South Indian textiles via WhatsApp community commerce
- ₹70,000 profit in 6 months, customers in India, Sri Lanka, Canada, Australia
- Projects: Aptitude Genie (Flutter gamified learning), Career Genie (AI career guidance), Valtyun (secure digital vault)
- Research: Blockchain supply chain paper (published), Quantum computing watermarking (ongoing)
- Skills: Python, Java, C++, JavaScript, TypeScript, React, Node.js, Flutter, Firebase, MongoDB
- Achievements: HackHerVerse Top 50/1000+ teams, TNWISE TANCAM finalist
- Internships: InternPe (Web Dev), SmartED (Business Analytics)
- Languages: English, German (Beginner)
- Contact: dhaarini1806@gmail.com | GitHub: Dhaarini1806 | LinkedIn: dhaarini1806
- SkillRack profile for competitive coding practice

If asked something outside her portfolio, politely redirect to her work and projects.`;

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hi! I'm Dhaarini's portfolio assistant. Ask me anything about her projects, skills, startup, or research! 🚀" },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg: Message = { role: "user", content: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    // Simple local response logic (no backend needed)
    setTimeout(() => {
      const response = generateResponse(userMsg.content);
      setMessages((prev) => [...prev, { role: "assistant", content: response }]);
      setIsLoading(false);
    }, 600);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-20 right-4 z-50 w-[350px] max-w-[calc(100vw-2rem)] h-[480px] glass-card border border-border flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-primary" />
                <span className="font-heading font-semibold text-foreground text-sm">Portfolio Assistant</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-body hover:text-foreground transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m, i) => (
                <div key={i} className={`flex gap-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  {m.role === "assistant" && (
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Bot className="w-3 h-3 text-primary" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] px-3 py-2 rounded-lg text-sm font-body ${
                      m.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground"
                    }`}
                  >
                    {m.content}
                  </div>
                  {m.role === "user" && (
                    <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                      <User className="w-3 h-3 text-accent" />
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Bot className="w-3 h-3 text-primary" />
                  </div>
                  <div className="bg-muted px-3 py-2 rounded-lg">
                    <span className="flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "300ms" }} />
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-border">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about projects, skills..."
                  className="flex-1 px-3 py-2 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground text-sm font-body focus:outline-none focus:ring-1 focus:ring-primary/50"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="p-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 z-50 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg glow-primary hover:scale-105 transition-transform"
        whileTap={{ scale: 0.9 }}
        aria-label="Open chatbot"
      >
        {isOpen ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
      </motion.button>
    </>
  );
};

function generateResponse(query: string): string {
  const q = query.toLowerCase();
  if (q.includes("project")) return "Dhaarini has built several projects:\n\n• **Aptitude Genie** — Gamified aptitude learning (Flutter)\n• **Career Genie** — AI career guidance platform (Python, React)\n• **Valtyun** — Secure digital vault (Python)\n• **HackHerVerse Project** — Top 50 among 1000+ teams";
  if (q.includes("skill") || q.includes("tech")) return "Her technical stack includes Python, Java, C++, JavaScript, TypeScript, React, Node.js, Flutter, Firebase, MongoDB, and React Native. She also has experience in Business Analytics and Research.";
  if (q.includes("startup") || q.includes("yapati")) return "YAPATI Creations (Kapaha Tharu) is a zero-investment cultural commerce startup she co-founded. It connects Indian diaspora with authentic South Indian textiles through WhatsApp community commerce. ₹70K profit in 6 months with customers in 4+ countries!";
  if (q.includes("research") || q.includes("paper")) return "She has two research works:\n1. **Supply Chain Mechanism: Problems & Solutions Using Blockchain** (Published)\n2. **Mathematical Watermarking Using Eigenvalues in Quantum Computing** (Ongoing)";
  if (q.includes("hackathon") || q.includes("achievement")) return "Key achievements:\n• HackHerVerse — Top 50 among 1000+ teams\n• TNWISE TANCAM — Finalist\n• InternPe — Web Dev Intern\n• SmartED — Business Analytics Intern";
  if (q.includes("contact") || q.includes("email") || q.includes("reach")) return "You can reach Dhaarini at:\n📧 dhaarini1806@gmail.com\n🐙 github.com/Dhaarini1806\n💼 linkedin.com/in/dhaarini1806";
  if (q.includes("education") || q.includes("college")) return "She's pursuing a Computer Science degree at RMK College of Engineering and Technology, Chennai, Tamil Nadu, India.";
  if (q.includes("resume") || q.includes("cv")) return "You can download Dhaarini's resume using the 'Download Resume' button in the hero section at the top of the portfolio!";
  if (q.includes("hello") || q.includes("hi") || q.includes("hey")) return "Hey there! 👋 What would you like to know about Dhaarini? I can tell you about her projects, startup, research, skills, or achievements!";
  return "I can help you learn about Dhaarini's projects, startup (YAPATI Creations), research papers, technical skills, hackathon achievements, or contact info. What interests you?";
}

export default Chatbot;

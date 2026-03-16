import { motion } from "framer-motion";
import { Trophy, MapPin, Users, Calendar, ExternalLink } from "lucide-react";

const hackathons = [
  {
    name: "HackHerVerse-1",
    organizer: "Google WTM × Rajalakshmi Engineering College",
    result: "Top 50 / 1000+ teams",
    team: "NEXTGEN INNOVATORS",
    date: "May 2025",
    highlight: true,
    description: "48-hour national hackathon focused on women in tech innovation. Built a solution that earned recognition among the top 50 teams nationwide.",
  },
  {
    name: "TANCAM Hackathon",
    organizer: "TNWISE × Rajalakshmi Engineering College × Dassault",
    result: "Finalist",
    team: "Dhaarini R",
    date: "2025",
    highlight: true,
    description: "State-level hackathon organized by TANCAM with industry partnerships. Selected as a finalist for innovative problem-solving approach.",
  },
  {
    name: "Gen AI Exchange Hackathon",
    organizer: "Google Cloud × Hack2skill",
    result: "Prototype Submitted",
    team: "Dhaarini R",
    date: "Jan 2026",
    highlight: false,
    description: "National AI hackathon — submitted a prototype for 'AI-Powered Tool for Combating Misinformation' advancing India's Viksit Bharat vision.",
  },
  {
    name: "HackSecure X International",
    organizer: "UTEP × SUNY × University of Piraeus × AFI Edutech",
    result: "Participant — Team Veltrax",
    team: "Veltrax",
    date: "Jan 2026",
    highlight: false,
    description: "International cybersecurity hackathon spanning universities across USA, Greece, and India. Competed on security-focused challenges.",
  },
  {
    name: "CONPHY 2025 — Coding Contest",
    organizer: "SIMATS Engineering",
    result: "Participant",
    team: "Dhaarini R",
    date: "Aug 2025",
    highlight: false,
    description: "State-level intercollegiate technofest coding competition at SIMATS Engineering, Thandalam.",
  },
  {
    name: "CONPHY 2025 — Tech Debate",
    organizer: "SIMATS Engineering",
    result: "2nd/3rd Prize 🏆",
    team: "Dhaarini R",
    date: "Aug 2025",
    highlight: true,
    description: "Won a top position in the tech debate event at the state-level CONPHY technofest.",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const HackathonGallery = () => (
  <section id="hackathons" className="section-exhibit">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      <p className="text-sm font-mono text-primary mb-3 tracking-widest uppercase">Competitions</p>
      <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-10">Hackathon Gallery</h2>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid sm:grid-cols-2 gap-5"
      >
        {hackathons.map((h, i) => (
          <motion.div
            key={h.name}
            variants={{
              hidden: { opacity: 0, y: 30, scale: 0.95 },
              show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } },
            }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className={`glass-card-hover p-6 flex flex-col relative overflow-hidden ${
              h.highlight ? "border-primary/30" : ""
            }`}
            style={h.highlight ? { borderColor: "hsla(var(--primary), 0.3)" } : {}}
          >
            {h.highlight && (
              <div className="absolute top-0 right-0 px-3 py-1 bg-primary/10 text-primary text-[10px] font-mono rounded-bl-lg">
                Featured
              </div>
            )}
            <div className="flex items-start gap-3 mb-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                h.highlight ? "bg-accent/10" : "bg-muted"
              }`}>
                <Trophy className={`w-5 h-5 ${h.highlight ? "text-accent" : "text-primary"}`} />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-foreground">{h.name}</h3>
                <p className="text-xs text-body font-mono mt-0.5">{h.organizer}</p>
              </div>
            </div>
            <p className="text-body text-sm font-body leading-relaxed mb-4 flex-1">{h.description}</p>
            <div className="flex flex-wrap gap-3 text-xs font-mono text-body">
              <span className="inline-flex items-center gap-1">
                <Trophy className="w-3 h-3 text-accent" /> {h.result}
              </span>
              <span className="inline-flex items-center gap-1">
                <Users className="w-3 h-3" /> {h.team}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3 h-3" /> {h.date}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  </section>
);

export default HackathonGallery;

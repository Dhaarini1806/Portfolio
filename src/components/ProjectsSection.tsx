import { motion } from "framer-motion";
import { ExternalLink, Github, Trophy } from "lucide-react";

const projects = [
  {
    title: "Aptitude Genie",
    desc: "Gamified aptitude learning platform that makes competitive exam preparation engaging and effective.",
    tech: ["Flutter", "Dart", "Firebase"],
    hackathon: false,
  },
  {
    title: "Career Genie",
    desc: "AI-powered career guidance platform with intelligent chatbot assistance for students and professionals.",
    tech: ["Python", "React", "OpenAI", "Node.js"],
    hackathon: false,
  },
  {
    title: "Valtyun",
    desc: "Secure digital storage vault for sensitive documents and credentials with encryption-first architecture.",
    tech: ["Python", "Cryptography", "SQLite"],
    hackathon: false,
  },
  {
    title: "HackHerVerse Project",
    desc: "Innovation solution built during the national HackHerVerse hackathon — Top 50 among 1000+ teams.",
    tech: ["Python", "React", "AI/ML"],
    hackathon: true,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const ProjectsSection = () => (
  <section id="projects" className="section-exhibit">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      <p className="text-sm font-mono text-primary mb-3 tracking-widest uppercase">Work</p>
      <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-10">Featured Projects</h2>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid sm:grid-cols-2 gap-5"
      >
        {projects.map((p) => (
          <motion.div
            key={p.title}
            variants={{
              hidden: { opacity: 0, y: 30, scale: 0.95 },
              show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } },
            }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="glass-card-hover p-6 flex flex-col"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-heading font-semibold text-foreground text-lg">{p.title}</h3>
              {p.hackathon && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-accent/10 text-accent">
                  <Trophy className="w-3 h-3" /> Hackathon
                </span>
              )}
            </div>
            <p className="text-body text-sm font-body leading-relaxed mb-4 flex-1">{p.desc}</p>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {p.tech.map((t) => (
                <span key={t} className="px-2 py-0.5 text-[11px] font-mono rounded bg-muted text-muted-foreground">
                  {t}
                </span>
              ))}
            </div>
            <div className="flex gap-3">
              <a href="https://github.com/Dhaarini1806" target="_blank" rel="noopener noreferrer" className="text-body hover:text-foreground transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="text-body hover:text-foreground transition-colors">
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  </section>
);

export default ProjectsSection;

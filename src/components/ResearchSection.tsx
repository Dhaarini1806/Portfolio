import { motion } from "framer-motion";
import { BookOpen, Clock, FileText, ExternalLink, Award } from "lucide-react";

const papers = [
  {
    title: "Supply Chain Mechanism: Problems & Solutions Using Blockchain",
    subtitle: "Software Supply Chain Security in Blockchain Era",
    status: "Published",
    venue: "RMKCET × OWASP Conference",
    year: "2025",
    description: "Explored blockchain-based solutions for supply chain transparency, traceability, and security. Presented at an OWASP-affiliated conference.",
    tags: ["Blockchain", "Supply Chain", "Security", "OWASP"],
    icon: BookOpen,
  },
  {
    title: "Mathematical Watermarking Using Eigenvalues in Quantum Computing",
    subtitle: "Quantum-Resistant Digital Watermarking",
    status: "Ongoing",
    venue: "Independent Research",
    year: "2025–26",
    description: "Investigating eigenvalue-based watermarking techniques for quantum computing environments, exploring post-quantum security primitives.",
    tags: ["Quantum Computing", "Watermarking", "Eigenvalues", "Math"],
    icon: Clock,
  },
];

const ResearchSection = () => (
  <section id="research" className="section-exhibit">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      <p className="text-sm font-mono text-primary mb-3 tracking-widest uppercase">Research</p>
      <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-10">Academic Work</h2>

      <div className="space-y-6">
        {papers.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 0.5 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="glass-card-hover p-6 sm:p-8 relative overflow-hidden"
          >
            {/* Status badge */}
            <div className="absolute top-4 right-4">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono ${
                p.status === "Ongoing"
                  ? "bg-accent/10 text-accent"
                  : "bg-primary/10 text-primary"
              }`}>
                {p.status === "Ongoing" ? <Clock className="w-3 h-3" /> : <Award className="w-3 h-3" />}
                {p.status}
              </span>
            </div>

            <div className="flex gap-4 items-start">
              <motion.div
                initial={{ rotate: -20, opacity: 0 }}
                whileInView={{ rotate: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 + 0.1 }}
                className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center shrink-0"
              >
                <p.icon className="w-6 h-6 text-primary" />
              </motion.div>
              <div className="flex-1 min-w-0">
                <h3 className="font-heading font-bold text-foreground text-lg mb-1 pr-20">{p.title}</h3>
                <p className="text-xs text-body font-mono mb-3">{p.subtitle} · {p.venue} · {p.year}</p>
                <p className="text-body text-sm font-body leading-relaxed mb-4">{p.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 text-[11px] font-mono rounded bg-muted text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  </section>
);

export default ResearchSection;

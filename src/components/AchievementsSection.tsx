import { motion } from "framer-motion";
import { Award, Briefcase } from "lucide-react";

const achievements = [
  { icon: Award, title: "HackHerVerse Hackathon", desc: "Top 50 finalist among 1000+ teams", type: "hackathon" },
  { icon: Award, title: "TNWISE TANCAM Hackathon", desc: "Finalist", type: "hackathon" },
  { icon: Briefcase, title: "InternPe", desc: "Web Development Intern", type: "internship" },
  { icon: Briefcase, title: "SmartED", desc: "Business Analytics Intern", type: "internship" },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const AchievementsSection = () => (
  <section id="achievements" className="section-exhibit">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="max-w-2xl"
    >
      <p className="text-sm font-mono text-primary mb-3 tracking-widest uppercase">Recognition</p>
      <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-10">Achievements</h2>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid sm:grid-cols-2 gap-4"
      >
        {achievements.map((a) => (
          <motion.div
            key={a.title}
            variants={{
              hidden: { opacity: 0, y: 20, scale: 0.95 },
              show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4 } },
            }}
            whileHover={{ scale: 1.03, y: -3 }}
            className="glass-card-hover p-5 flex gap-3 items-start"
          >
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${a.type === "hackathon" ? "bg-accent/10" : "bg-primary/10"}`}>
              <a.icon className={`w-4 h-4 ${a.type === "hackathon" ? "text-accent" : "text-primary"}`} />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-foreground text-sm">{a.title}</h3>
              <p className="text-xs text-body font-mono mt-1">{a.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  </section>
);

export default AchievementsSection;

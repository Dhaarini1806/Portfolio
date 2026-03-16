import { motion } from "framer-motion";
import { Github, GitCommit, Star, GitFork } from "lucide-react";

const repos = [
  { name: "Aptitude-Genie", lang: "Dart", stars: 2, forks: 0 },
  { name: "Career-Genie", lang: "Python", stars: 3, forks: 1 },
  { name: "Valtyun", lang: "Python", stars: 1, forks: 0 },
];

const languages = [
  { name: "Python", pct: 40, color: "bg-primary" },
  { name: "Dart", pct: 25, color: "bg-accent" },
  { name: "JavaScript", pct: 20, color: "bg-foreground" },
  { name: "Other", pct: 15, color: "bg-muted-foreground" },
];

const GitHubSection = () => (
  <section id="github" className="section-exhibit">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="max-w-3xl"
    >
      <p className="text-sm font-mono text-primary mb-3 tracking-widest uppercase">Open Source</p>
      <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-10">GitHub Activity</h2>

      {/* Contribution graph placeholder */}
      <div className="glass-card p-6 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Github className="w-5 h-5 text-foreground" />
          <a href="https://github.com/Dhaarini1806" target="_blank" rel="noopener noreferrer" className="font-heading font-semibold text-foreground hover:text-primary transition-colors">
            @Dhaarini1806
          </a>
        </div>
        {/* Mini contribution grid */}
        <div className="grid grid-cols-[repeat(52,1fr)] gap-[2px]">
          {Array.from({ length: 364 }).map((_, i) => {
            const intensity = Math.random();
            const bg = intensity > 0.8 ? "bg-primary" : intensity > 0.5 ? "bg-primary/50" : intensity > 0.25 ? "bg-primary/20" : "bg-muted";
            return <div key={i} className={`aspect-square rounded-[2px] ${bg}`} />;
          })}
        </div>
      </div>

      {/* Top repos */}
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        {repos.map((r) => (
          <a key={r.name} href={`https://github.com/Dhaarini1806/${r.name}`} target="_blank" rel="noopener noreferrer" className="glass-card-hover p-4">
            <h4 className="font-mono text-sm text-foreground mb-1">{r.name}</h4>
            <div className="flex items-center gap-3 text-xs text-body font-mono">
              <span className="flex items-center gap-1"><Star className="w-3 h-3" />{r.stars}</span>
              <span className="flex items-center gap-1"><GitFork className="w-3 h-3" />{r.forks}</span>
              <span>{r.lang}</span>
            </div>
          </a>
        ))}
      </div>

      {/* Language bar */}
      <div className="glass-card p-4">
        <div className="flex rounded-full overflow-hidden h-2 mb-3">
          {languages.map((l) => (
            <div key={l.name} className={`${l.color}`} style={{ width: `${l.pct}%` }} />
          ))}
        </div>
        <div className="flex flex-wrap gap-4">
          {languages.map((l) => (
            <div key={l.name} className="flex items-center gap-1.5 text-xs text-body font-mono">
              <span className={`w-2 h-2 rounded-full ${l.color}`} />
              {l.name} {l.pct}%
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  </section>
);

export default GitHubSection;

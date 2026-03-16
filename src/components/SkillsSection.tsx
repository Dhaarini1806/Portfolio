import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Globe2, Layers, Lightbulb, Languages } from "lucide-react";

const skillGroups = [
  {
    heading: "Programming",
    icon: Code2,
    items: [
      { name: "Python", level: 90 },
      { name: "Java", level: 85 },
      { name: "C++", level: 80 },
      { name: "JavaScript", level: 85 },
      { name: "TypeScript", level: 75 },
      { name: "Solidity", level: 60 },
      { name: "Dart", level: 70 },
    ],
  },
  {
    heading: "Web Development",
    icon: Globe2,
    items: [
      { name: "HTML/CSS", level: 95 },
      { name: "React", level: 85 },
      { name: "Node.js", level: 80 },
      { name: "Git & GitHub", level: 85 },
    ],
  },
  {
    heading: "Frameworks & Data",
    icon: Layers,
    items: [
      { name: "React Native", level: 70 },
      { name: "Flutter", level: 75 },
      { name: "Firebase", level: 80 },
      { name: "MongoDB", level: 75 },
      { name: "AWS (Basics)", level: 60 },
      { name: "Blender 3D", level: 55 },
    ],
  },
  {
    heading: "Other Skills",
    icon: Lightbulb,
    items: [
      { name: "Business Analytics", level: 80 },
      { name: "Startup Development", level: 85 },
      { name: "Research & Writing", level: 80 },
      { name: "Ethical Hacking", level: 55 },
      { name: "Cloud Computing", level: 60 },
      { name: "Canva / Design", level: 70 },
    ],
  },
  {
    heading: "Languages",
    icon: Languages,
    items: [
      { name: "English", level: 95 },
      { name: "Tamil", level: 95 },
      { name: "German (Beginner)", level: 30 },
    ],
  },
];

const SkillsSection = () => {
  const [activeGroup, setActiveGroup] = useState(0);

  return (
    <section id="skills" className="section-exhibit">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl"
      >
        <p className="text-sm font-mono text-primary mb-3 tracking-widest uppercase">Toolkit</p>
        <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-10">Engineering Skills</h2>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {skillGroups.map((g, i) => (
            <button
              key={g.heading}
              onClick={() => setActiveGroup(i)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-mono transition-all ${
                activeGroup === i
                  ? "bg-primary text-primary-foreground glow-primary"
                  : "glass-card text-body hover:text-foreground"
              }`}
            >
              <g.icon className="w-4 h-4" />
              {g.heading}
            </button>
          ))}
        </div>

        {/* Skill bars */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeGroup}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {skillGroups[activeGroup].items.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.02 }}
                className="glass-card-hover p-4"
              >
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-heading font-semibold text-foreground">{skill.name}</span>
                  <span className="text-xs font-mono text-body">{skill.level}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.05, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(90deg, hsl(var(--primary)), hsl(var(--accent)))`,
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Total skills count */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-4 mt-8"
        >
          {skillGroups.map((g) => (
            <div key={g.heading} className="glass-card px-4 py-2">
              <p className="text-xs text-body font-mono">{g.heading}</p>
              <p className="text-lg font-heading font-bold text-foreground">{g.items.length}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default SkillsSection;

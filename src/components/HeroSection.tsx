import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Briefcase, Download, FolderOpen, Mail } from "lucide-react";

const buildingItems = [
  "Building YAPATI Creations →",
  "Developing AI-based platforms →",
  "Researching blockchain & quantum computing →",
  "Creating developer tools & software →",
];

const HeroSection = () => {
  const [currentItem, setCurrentItem] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const target = buildingItems[currentItem];
    const speed = isDeleting ? 30 : 60;

    if (!isDeleting && displayText === target) {
      const timeout = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setCurrentItem((prev) => (prev + 1) % buildingItems.length);
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayText(
        isDeleting ? target.slice(0, displayText.length - 1) : target.slice(0, displayText.length + 1)
      );
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentItem]);

  const handleResumeDownload = () => {
    // Create a placeholder resume download
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Dhaarini_R_Resume.pdf";
    link.click();
  };

  return (
    <section id="hero" className="section-exhibit relative">
      <div className="max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm font-mono text-primary mb-4 tracking-widest uppercase"
          >
            Portfolio
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-5xl sm:text-7xl font-heading font-bold tracking-tight mb-4"
          >
            Dhaarini R
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-2 mb-6"
          >
            {["Computer Science Engineer", "Startup Co-Founder", "AI & Systems Builder"].map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="px-3 py-1 text-xs font-mono glass-card text-body"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-lg text-body max-w-xl mb-6 font-body leading-relaxed"
          >
            Building startups, intelligent systems, and technology that solves real-world problems.
          </motion.p>

          {/* Typed current focus */}
          <div className="h-8 mb-10 font-mono text-sm text-accent">
            <span>{displayText}</span>
            <span className="animate-blink">▌</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-wrap gap-3"
          >
            <a href="#projects" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-body text-sm font-medium hover:opacity-90 transition-opacity glow-primary">
              <FolderOpen className="w-4 h-4" /> View Projects
            </a>
            <a href="#startup" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-muted text-foreground font-body text-sm font-medium hover:bg-muted/80 transition-colors">
              <Briefcase className="w-4 h-4" /> Explore Startup
            </a>
            <button
              onClick={handleResumeDownload}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-primary/30 text-primary font-body text-sm font-medium hover:bg-primary/10 transition-colors"
            >
              <Download className="w-4 h-4" /> Resume
            </button>
            <a href="#contact" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-body font-body text-sm font-medium hover:text-foreground hover:border-foreground/20 transition-colors">
              <Mail className="w-4 h-4" /> Contact
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown className="w-5 h-5 text-muted-foreground" />
      </motion.div>
    </section>
  );
};

export default HeroSection;

import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Menu, X } from "lucide-react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Startups", href: "#startup" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Certificates", href: "#certificates" },
  { label: "Hackathons", href: "#hackathons" },
  { label: "Research", href: "#research" },
  { label: "Achievements", href: "#achievements" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { icon: Github, href: "https://github.com/Dhaarini1806", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/dhaarini1806", label: "LinkedIn" },
  { icon: Mail, href: "mailto:dhaarini1806@gmail.com", label: "Email" },
];

const CommandBar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-4 left-4 z-50 p-2 glass-card lg:hidden"
        aria-label="Toggle navigation"
      >
        {mobileOpen ? <X className="w-5 h-5 text-foreground" /> : <Menu className="w-5 h-5 text-foreground" />}
      </button>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: mobileOpen ? 0 : -300 }}
        className="fixed top-0 left-0 h-full w-64 z-40 flex flex-col justify-between py-10 px-6 border-r border-border bg-surface lg:translate-x-0 lg:w-[18vw] lg:min-w-[200px] lg:max-w-[280px]"
        style={{ transform: undefined }}
      >
        <style>{`
          @media (min-width: 1024px) {
            aside { transform: translateX(0) !important; }
          }
        `}</style>
        <div>
          <a href="#hero" className="block mb-8" onClick={() => setMobileOpen(false)}>
            <h2 className="text-xl font-bold font-heading tracking-tight text-foreground">Dhaarini R</h2>
            <p className="text-xs text-body font-mono mt-1">CS Engineer · Founder</p>
          </a>

          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-md text-sm text-body hover:text-foreground hover:bg-muted transition-colors font-body"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md text-body hover:text-foreground hover:bg-muted transition-colors"
                aria-label={s.label}
              >
                <s.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
          <p className="text-xs text-muted-foreground font-mono">
            Press <kbd className="px-1.5 py-0.5 rounded bg-muted text-foreground text-[10px]">Ctrl+K</kbd> to search
          </p>
        </div>
      </motion.aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-background/80 z-30 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
};

export default CommandBar;

import { motion } from "framer-motion";
import { ExternalLink, Award, Shield } from "lucide-react";

const certificates = [
  { name: "CONPHY 2025 — Tech Debate (2nd/3rd Prize)", issuer: "SIMATS Engineering", year: "2025" },
  { name: "Idea Contest — Merit Prize", issuer: "RMKCET S&H Club", year: "2025" },
  { name: "Film Book Review — Merit Prize", issuer: "RMKCET Language Club", year: "2025" },
  { name: "CONPHY 2025 — Coding Contest", issuer: "SIMATS Engineering", year: "2025" },
  { name: "Digital Design Blender", issuer: "MindBox", year: "2019" },
  { name: "Internship — Full Stack", issuer: "Futurenet Technologies", year: "2025" },
  { name: "Academic Achievement Award", issuer: "RMKCET CSE", year: "2026" },
  { name: "TechDay'25 — Cloud Computing", issuer: "RMKCET IE(I)", year: "2025" },
  { name: "Top 10 CGPA — II Year", issuer: "RMKCET CSE", year: "2026" },
  { name: "TANCAM Hackathon — Appreciation", issuer: "TNWISE / Rajalakshmi EC", year: "2025" },
  { name: "Vidyutrenz — Technical Event", issuer: "Chennai Institute of Tech", year: "2023" },
  { name: "Gen AI Exchange Hackathon", issuer: "Google Cloud × Hack2skill", year: "2025" },
  { name: "HackHerVerse-1 — Participation", issuer: "Google WTM × Rajalakshmi EC", year: "2025" },
  { name: "Blockchain Supply Chain — Paper", issuer: "RMKCET × OWASP", year: "2025" },
  { name: "Mastering Solidity (Ethereum)", issuer: "Udemy", year: "2026" },
  { name: "Toastmasters Speech Contest", issuer: "Toastmasters International", year: "2025" },
  { name: "Rajya Puraskar Award", issuer: "Bharat Scouts & Guides", year: "2025" },
  { name: "IIC Innovation — 2nd Prize", issuer: "RMKCET Innovation Council", year: "2026" },
  { name: "Web Development Intern", issuer: "InternPe", year: "2025" },
  { name: "Summer Intern — Project SEVA", issuer: "Pledge A Smile Foundation", year: "2025" },
  { name: "Duolingo Ruby League — 503 XP", issuer: "Duolingo (German)", year: "2025" },
  { name: "Enhancing Soft Skills (68%)", issuer: "NPTEL — IIT Madras", year: "2025" },
  { name: "HackSecure X International", issuer: "UTEP / SUNY / Piraeus", year: "2026" },
  { name: "HTML5 — The Language", issuer: "Infosys Springboard", year: "2025" },
  { name: "Python for Data Science (70%)", issuer: "NPTEL — IIT Madras", year: "2025" },
  { name: "Quizathon — Girl Child Day", issuer: "Yavarum Kelir SDA", year: "2026" },
  { name: "SkillRack — 728 Programs Solved", issuer: "SkillRack Leaderboard #2", year: "2026" },
  { name: "Top 10 CGPA III Sem (8.813)", issuer: "RMKCET CSE", year: "2026" },
  { name: "Software Engineering & Agile", issuer: "Infosys Springboard", year: "2024" },
  { name: "AWS Solutions Architecture", issuer: "Forage × AWS", year: "2025" },
  { name: "C++ Programming Beginner", issuer: "Infosys Springboard", year: "2025" },
  { name: "C++ Practical — Organogram", issuer: "Infosys Springboard", year: "2025" },
  { name: "Canva Bootcamp", issuer: "LetsUpgrade × NSDC", year: "2025" },
  { name: "Excel Bootcamp", issuer: "LetsUpgrade × NSDC", year: "2025" },
  { name: "Git & GitHub Bootcamp", issuer: "LetsUpgrade × NSDC", year: "2025" },
  { name: "Edge Computing Seminar", issuer: "RMKCET CSE", year: "2026" },
  { name: "Ethical Hacking for Beginners", issuer: "Infosys Springboard", year: "2026" },
  { name: "Programming using Java", issuer: "Infosys Springboard", year: "2025" },
  { name: "Node.js Bootcamp", issuer: "LetsUpgrade × NSDC", year: "2025" },
  { name: "Data Science with Python", issuer: "LetsUpgrade × NSDC", year: "2025" },
];

const CertificatesSection = () => (
  <section id="certificates" className="section-exhibit overflow-hidden">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      <p className="text-sm font-mono text-primary mb-3 tracking-widest uppercase px-8">Credentials</p>
      <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-2 px-8">
        Certificates & Profiles
      </h2>
      <p className="text-body text-sm font-mono mb-8 px-8">{certificates.length} verified credentials</p>

      {/* Profile links */}
      <div className="flex flex-wrap gap-3 mb-10 px-8">
        {[
          { name: "SkillRack Profile", href: "https://www.skillrack.com", icon: Award, color: "text-accent" },
          { name: "HackerRank Profile", href: "https://www.hackerrank.com", icon: Award, color: "text-primary" },
          { name: "TryHackMe Profile", href: "https://tryhackme.com", icon: Shield, color: "text-green-400" },
          { name: "Duolingo Profile", href: "https://www.duolingo.com", icon: Award, color: "text-yellow-400" },
        ].map((profile) => (
          <a
            key={profile.name}
            href={profile.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 glass-card-hover text-sm font-mono text-foreground hover:text-primary transition-colors"
          >
            <profile.icon className={`w-4 h-4 ${profile.color}`} />
            {profile.name}
            <ExternalLink className="w-3 h-3" />
          </a>
        ))}
      </div>

      {/* Infinite scrolling marquee — Row 1 */}
      <div className="relative mb-4">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex gap-4 animate-marquee">
          {[...certificates.slice(0, 20), ...certificates.slice(0, 20)].map((cert, i) => (
            <motion.div
              key={`r1-${cert.name}-${i}`}
              whileHover={{ scale: 1.05, y: -4 }}
              className="glass-card-hover px-5 py-4 min-w-[260px] shrink-0 cursor-default"
            >
              <p className="font-heading font-semibold text-foreground text-sm mb-1 whitespace-nowrap">{cert.name}</p>
              <p className="text-xs text-body font-mono">{cert.issuer} · {cert.year}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Infinite scrolling marquee — Row 2 (reverse) */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex gap-4 animate-marquee-reverse">
          {[...certificates.slice(20), ...certificates.slice(20)].map((cert, i) => (
            <motion.div
              key={`r2-${cert.name}-${i}`}
              whileHover={{ scale: 1.05, y: -4 }}
              className="glass-card-hover px-5 py-4 min-w-[260px] shrink-0 cursor-default"
            >
              <p className="font-heading font-semibold text-foreground text-sm mb-1 whitespace-nowrap">{cert.name}</p>
              <p className="text-xs text-body font-mono">{cert.issuer} · {cert.year}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  </section>
);

export default CertificatesSection;

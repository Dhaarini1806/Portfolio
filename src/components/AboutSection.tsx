import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const AboutSection = () => (
  <section id="about" className="section-exhibit">
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
      className="max-w-2xl"
    >
      <motion.p variants={item} className="text-sm font-mono text-primary mb-3 tracking-widest uppercase">About</motion.p>
      <motion.h2 variants={item} className="text-3xl sm:text-4xl font-heading font-bold mb-6">Who I Am</motion.h2>
      <motion.div variants={item} className="space-y-4 text-body font-body leading-relaxed">
        <p>
          Computer Science undergraduate at RMK College of Engineering and Technology with deep interests in software engineering, artificial intelligence, and startup innovation.
        </p>
        <p>
          Co-Founder and Chief Marketing Officer of <span className="text-accent font-medium">YAPATI Creations</span>, a community-driven cultural commerce startup connecting global Indian communities with authentic South Indian products.
        </p>
        <p>
          Active hackathon participant, building innovative software products and researching blockchain and quantum computing. My mission is to build impactful technology that solves real-world problems.
        </p>
      </motion.div>

      <motion.div
        variants={container}
        className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10"
      >
        {[
          { value: "3+", label: "Projects" },
          { value: "2", label: "Research Papers" },
          { value: "₹70K", label: "Startup Revenue" },
          { value: "Top 50", label: "Hackathon Rank" },
        ].map((stat) => (
          <motion.div
            key={stat.label}
            variants={item}
            whileHover={{ scale: 1.05, y: -4 }}
            className="glass-card p-4 text-center"
          >
            <p className="text-2xl font-heading font-bold text-foreground">{stat.value}</p>
            <p className="text-xs text-body font-mono mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  </section>
);

export default AboutSection;

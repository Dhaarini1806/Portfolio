import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Globe, Package, DollarSign, Rocket, ShoppingBag } from "lucide-react";

const startups = [
  {
    id: "frissco",
    name: "Frissco",
    tagline: "Fresh Commerce · Co-Founder",
    description: "Frissco is the primary venture — a next-generation commerce platform focused on delivering fresh, authentic products directly to consumers through community-driven distribution channels.",
    milestones: [
      {
        icon: Rocket,
        title: "Product-Led Growth",
        desc: "Building a scalable commerce engine with technology-first approach, optimizing supply chain from source to consumer.",
      },
      {
        icon: Globe,
        title: "Community Distribution",
        desc: "Leveraging social commerce and WhatsApp-based networks to build trust-driven customer relationships at scale.",
      },
      {
        icon: TrendingUp,
        title: "Scaling Operations",
        desc: "Expanding product categories and geographies with demand-based sourcing and zero-waste logistics model.",
      },
    ],
    metrics: [
      { label: "Focus", value: "Primary" },
      { label: "Model", value: "D2C" },
      { label: "Stage", value: "Building" },
    ],
  },
  {
    id: "yapati",
    name: "YAPATI Creations",
    tagline: "Kapaha Tharu · Co-Founder & CMO",
    description: "YAPATI Creations began as a zero-investment work-from-home startup by a mother who left banking to care for her family — connecting diaspora communities with authentic South Indian textiles.",
    milestones: [
      {
        icon: DollarSign,
        title: "Zero-Investment Genesis",
        desc: "Started with zero capital — proving that innovation doesn't require investment, just conviction.",
      },
      {
        icon: Package,
        title: "Community Commerce Engine",
        desc: "Built distribution through curated WhatsApp groups, connecting diaspora communities with authentic South Indian textiles.",
      },
      {
        icon: TrendingUp,
        title: "Demand-Based Logistics",
        desc: "Prepaid, demand-based sourcing from Salem, Erode, and Elampillai — eliminating inventory risk entirely.",
      },
      {
        icon: Globe,
        title: "Global Reach",
        desc: "Customers across India, Sri Lanka, Canada, and Australia. ₹70,000 profit within the first 6 months.",
      },
    ],
    metrics: [
      { label: "Profit (6 months)", value: "₹70,000" },
      { label: "Investment", value: "₹0" },
      { label: "Countries", value: "4+" },
      { label: "Model", value: "Demand-Based" },
    ],
  },
];

const StartupSection = () => {
  const [activeStartup, setActiveStartup] = useState("frissco");
  const current = startups.find((s) => s.id === activeStartup)!;

  return (
    <section id="startup" className="section-exhibit">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-sm font-mono text-primary mb-3 tracking-widest uppercase">Startups</p>
        <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-6">Venture Portfolio</h2>

        {/* Tabs */}
        <div className="flex gap-3 mb-8">
          {startups.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveStartup(s.id)}
              className={`px-5 py-2.5 rounded-lg font-heading font-semibold text-sm transition-all ${
                activeStartup === s.id
                  ? "bg-primary text-primary-foreground glow-primary"
                  : "glass-card text-body hover:text-foreground"
              }`}
            >
              {s.id === "frissco" ? <Rocket className="w-4 h-4 inline mr-2" /> : <ShoppingBag className="w-4 h-4 inline mr-2" />}
              {s.name}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-body font-mono text-sm mb-2">{current.tagline}</p>
            <p className="text-body font-body text-sm leading-relaxed mb-10 max-w-2xl">{current.description}</p>

            {/* Timeline */}
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-border hidden sm:block" />
              <div className="space-y-8">
                {current.milestones.map((m, i) => (
                  <motion.div
                    key={m.title}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.15 }}
                    className="relative pl-0 sm:pl-12"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 + 0.2, type: "spring" }}
                      className="hidden sm:flex absolute left-0 top-2 w-9 h-9 rounded-full bg-muted items-center justify-center border border-border"
                    >
                      <m.icon className="w-4 h-4 text-primary" />
                    </motion.div>
                    <div className="glass-card-hover p-6">
                      <div className="flex items-center gap-2 mb-2 sm:hidden">
                        <m.icon className="w-4 h-4 text-primary" />
                        <h3 className="font-heading font-semibold text-foreground">{m.title}</h3>
                      </div>
                      <h3 className="font-heading font-semibold text-foreground mb-2 hidden sm:block">{m.title}</h3>
                      <p className="text-body text-sm font-body leading-relaxed">{m.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Key metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-4 mt-10"
            >
              {current.metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="glass-card px-5 py-3"
                >
                  <p className="text-lg font-heading font-bold text-accent">{m.value}</p>
                  <p className="text-xs text-body font-mono">{m.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default StartupSection;

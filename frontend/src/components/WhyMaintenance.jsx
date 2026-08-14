import { motion } from "framer-motion";
import { ShieldAlert, Clock, BrainCircuit } from "lucide-react";

const cards = [
  {
    icon: <ShieldAlert className="w-6 h-6 text-[#3D6BFF]" />,
    title: "Detect Early",
    description:
      "Sensor patterns often reveal developing issues long before a machine fails. Catch problems while they are still small.",
  },
  {
    icon: <Clock className="w-6 h-6 text-[#35E1C7]" />,
    title: "Reduce Downtime",
    description:
      "Unplanned downtime is expensive. Identifying risk early lets maintenance teams act before production stops.",
  },
  {
    icon: <BrainCircuit className="w-6 h-6 text-[#3D6BFF]" />,
    title: "Make Better Decisions",
    description:
      "Combine machine learning predictions, explainable insights, and AI recommendations to plan maintenance with confidence.",
  },
];

const WhyMaintenance = () => {
  return (
    <section id="why" className="py-24 bg-[#0A1330]/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#EAF0FF] mb-4">
            Why Predictive Maintenance?
          </h2>
          <p className="text-[#8B97C4] max-w-2xl mx-auto">
            Move from reactive repairs to proactive decisions with data-driven insights.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-[rgba(19,31,64,0.55)] border border-white/5 hover:border-[#3D6BFF]/30 transition-all backdrop-blur-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-[#3D6BFF]/10 flex items-center justify-center mb-5">
                {card.icon}
              </div>
              <h3 className="text-xl font-semibold text-[#EAF0FF] mb-3">{card.title}</h3>
              <p className="text-[#8B97C4] leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyMaintenance;
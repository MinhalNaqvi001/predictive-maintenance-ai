import { motion } from "framer-motion";
import { Bot } from "lucide-react";

const recommendations = {
  Low: "Current sensor readings are within normal operating ranges. Continue regular monitoring and follow the standard preventive maintenance schedule.",
  Medium:
    "Several sensor values are approaching concerning levels. Schedule an inspection of the tool and drive system within the next production cycle to prevent further degradation.",
  High: "Current sensor conditions indicate that torque and tool wear are contributing significantly to the machine's predicted risk. Inspect the drive system and evaluate tool condition before continuing extended operation. Consider reducing load if possible.",
};

const MaintenanceAdvisor = ({ riskLevel }) => {
  if (!riskLevel) return null;

  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-[#EAF0FF] mb-3">AI Maintenance Advisor</h2>
          <p className="text-[#8B97C4]">
            Actionable recommendations based on machine condition and model explanation.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-8 rounded-3xl bg-[rgba(19,31,64,0.55)] border border-white/10 backdrop-blur-xl"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#3D6BFF]/15 flex items-center justify-center shrink-0">
              <Bot className="text-[#3D6BFF]" size={24} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#EAF0FF] mb-3">Recommended Action</h3>
              <p className="text-[#8B97C4] leading-relaxed">
                {recommendations[riskLevel] || recommendations.Low}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MaintenanceAdvisor;
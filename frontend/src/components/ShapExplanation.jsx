import { motion } from "framer-motion";

const ShapExplanation = ({ shapExplanation }) => {
  if (!shapExplanation || shapExplanation.length === 0) return null;

  // Find the maximum absolute impact for scaling the bars
  const maxImpact = Math.max(...shapExplanation.map((item) => Math.abs(item.impact)));

  return (
    <section id="explainability" className="py-20 bg-[#0A1330]/30">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-[#EAF0FF] mb-3">
            Why did the model make this prediction?
          </h2>
          <p className="text-[#8B97C4]">
            Understand which machine conditions influenced the failure risk.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-8 rounded-3xl bg-[rgba(19,31,64,0.55)] border border-white/10 backdrop-blur-xl"
        >
          <div className="space-y-5">
            {shapExplanation.map((item, index) => (
              <div key={item.feature}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-[#EAF0FF] font-medium">{item.feature}</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      item.direction === "increases_failure"
                        ? "bg-rose-500/15 text-rose-400"
                        : "bg-emerald-500/15 text-emerald-400"
                    }`}
                  >
                    {item.direction === "increases_failure" ? "Increases Risk" : "Decreases Risk"}
                  </span>
                </div>

                <div className="h-3 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(Math.abs(item.impact) / maxImpact) * 100}%` }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    className={`h-full rounded-full ${
                      item.direction === "increases_failure"
                        ? "bg-gradient-to-r from-rose-500 to-rose-400"
                        : "bg-gradient-to-r from-emerald-500 to-emerald-400"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 rounded-xl bg-[#05070E]/50 border border-white/5">
            <p className="text-sm text-[#8B97C4] leading-relaxed">
              <span className="text-[#EAF0FF] font-medium">Summary: </span>
              {shapExplanation[0]?.feature} and {shapExplanation[1]?.feature} were the strongest
              contributors to the predicted failure risk.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ShapExplanation;
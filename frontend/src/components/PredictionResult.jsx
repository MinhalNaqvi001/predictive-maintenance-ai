import { motion } from "framer-motion";
import HealthRing from "./HealthRing";

const PredictionResult = ({ result, formData }) => {
  if (!result) {
    return (
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="p-12 rounded-3xl bg-[rgba(19,31,64,0.4)] border border-white/5 border-dashed">
            <p className="text-[#8B97C4]">No diagnostic available yet.</p>
            <p className="text-sm text-[#8B97C4]/60 mt-2">
              Run a diagnosis above to see machine health insights.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const riskStyles = {
    Low: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    Medium: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    High: "text-rose-400 bg-rose-500/10 border-rose-500/20",
  };

  return (
    <section className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-8 md:p-10 rounded-3xl bg-[rgba(19,31,64,0.55)] border border-white/10 backdrop-blur-xl"
        >
          <h2 className="text-2xl font-bold text-[#EAF0FF] mb-8 text-center">
            Diagnostic Report
          </h2>

          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Health Ring */}
            <HealthRing score={result.machine_health_score} riskLevel={result.risk_level} />

            {/* Metrics */}
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-[#05070E]/50 border border-white/5">
                <div className="text-sm text-[#8B97C4] mb-1">Failure Probability</div>
                <div className="text-3xl font-bold text-[#EAF0FF]">
                  {(result.failure_probability * 100).toFixed(2)}%
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#05070E]/50 border border-white/5">
                <div className="text-sm text-[#8B97C4] mb-1">Risk Level</div>
                <div
                  className={`inline-flex px-4 py-1.5 rounded-full text-sm font-semibold border ${
                    riskStyles[result.risk_level]
                  }`}
                >
                  {result.risk_level.toUpperCase()}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#05070E]/50 border border-white/5">
                <div className="text-sm text-[#8B97C4] mb-1">Machine Health Score</div>
                <div className="text-3xl font-bold text-[#EAF0FF]">
                  {result.machine_health_score}
                  <span className="text-lg text-[#8B97C4]"> / 100</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sensor Summary */}
          {formData && (
            <div className="mt-10 pt-8 border-t border-white/5">
              <h3 className="text-sm text-[#8B97C4] mb-4">Sensor Summary</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                <div className="px-3 py-2 rounded-lg bg-white/5">
                  Type: <span className="text-[#EAF0FF]">{formData.Type}</span>
                </div>
                <div className="px-3 py-2 rounded-lg bg-white/5">
                  Air Temp: <span className="text-[#EAF0FF]">{formData.air_temperature} K</span>
                </div>
                <div className="px-3 py-2 rounded-lg bg-white/5">
                  Process Temp: <span className="text-[#EAF0FF]">{formData.process_temperature} K</span>
                </div>
                <div className="px-3 py-2 rounded-lg bg-white/5">
                  Speed: <span className="text-[#EAF0FF]">{formData.rotational_speed} RPM</span>
                </div>
                <div className="px-3 py-2 rounded-lg bg-white/5">
                  Torque: <span className="text-[#EAF0FF]">{formData.torque} Nm</span>
                </div>
                <div className="px-3 py-2 rounded-lg bg-white/5">
                  Tool Wear: <span className="text-[#EAF0FF]">{formData.tool_wear} min</span>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default PredictionResult;
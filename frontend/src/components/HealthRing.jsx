import { motion } from "framer-motion";

const HealthRing = ({ score = 0, riskLevel = "Low" }) => {
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;

  const riskColors = {
    Low: { ring: "#34D399", text: "text-emerald-400", bg: "bg-emerald-500/10" },
    Medium: { ring: "#FBBF24", text: "text-amber-400", bg: "bg-amber-500/10" },
    High: { ring: "#F87171", text: "text-rose-400", bg: "bg-rose-500/10" },
  };

  const colors = riskColors[riskLevel] || riskColors.Low;

  const statusText = {
    Low: "HEALTHY",
    Medium: "ATTENTION",
    High: "CRITICAL",
  };

  return (
    <div className="relative w-56 h-56 mx-auto">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
        {/* Background circle */}
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="12"
        />
        {/* Progress circle */}
        <motion.circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke={colors.ring}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - progress }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          style={{ filter: `drop-shadow(0 0 8px ${colors.ring}40)` }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="text-5xl font-bold text-[#EAF0FF]"
        >
          {score}
        </motion.div>
        <div className="text-xs text-[#8B97C4] tracking-widest mt-1">MACHINE HEALTH</div>
        <div className={`mt-2 px-3 py-0.5 rounded-full text-xs font-medium ${colors.bg} ${colors.text}`}>
          {statusText[riskLevel]}
        </div>
      </div>
    </div>
  );
};

export default HealthRing;
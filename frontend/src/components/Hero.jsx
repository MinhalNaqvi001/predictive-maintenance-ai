import { motion } from "framer-motion";
import { Activity, ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0A1330] via-[#05070E] to-[#05070E]" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#3D6BFF]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-[#35E1C7]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3D6BFF]/10 border border-[#3D6BFF]/20 text-[#3D6BFF] text-sm mb-6">
            <Activity size={14} />
            AI-Powered Predictive Maintenance
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-[#EAF0FF] mb-6">
            Predict Failures Before They Become{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3D6BFF] to-[#35E1C7]">
              Downtime.
            </span>
          </h1>

          <p className="text-[#8B97C4] text-lg max-w-lg mb-10 leading-relaxed">
            Analyze real-time machine sensor data using machine learning to estimate failure risk,
            understand contributing factors, and receive actionable maintenance recommendations.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#diagnostics"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#3D6BFF] hover:bg-[#3D6BFF]/90 text-white font-medium transition-all shadow-lg shadow-[#3D6BFF]/25"
            >
              Run Machine Diagnostics
              <ArrowRight size={18} />
            </a>
            <a
              href="#why"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/10 hover:border-white/20 text-[#EAF0FF] font-medium transition-all"
            >
              How It Works
            </a>
          </div>
        </motion.div>

        {/* Right visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center"
        >
          <div className="relative w-72 h-72 md:w-80 md:h-80">
            {/* Outer ring */}
            <div className="absolute inset-0 rounded-full border border-[#3D6BFF]/20" />
            <div className="absolute inset-4 rounded-full border border-[#35E1C7]/15" />
            <div className="absolute inset-8 rounded-full border border-white/5" />

            {/* Center content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-5xl font-bold text-[#EAF0FF]">98</div>
              <div className="text-sm text-[#8B97C4] tracking-widest mt-1">HEALTH SCORE</div>
              <div className="mt-3 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium">
                HEALTHY
              </div>
            </div>

            {/* Animated pulse rings */}
            <div className="absolute inset-0 rounded-full border border-[#3D6BFF]/30 animate-ping opacity-20" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
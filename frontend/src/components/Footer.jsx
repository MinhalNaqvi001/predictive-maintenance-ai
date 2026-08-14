const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <div className="text-lg font-semibold text-[#EAF0FF]">
            Predictive<span className="text-[#3D6BFF]">Maint</span>
          </div>
          <p className="text-sm text-[#8B97C4] mt-1">
            Machine intelligence for proactive maintenance.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-[#8B97C4]">
          <span className="px-3 py-1 rounded-full bg-white/5">Machine Learning</span>
          <span className="px-3 py-1 rounded-full bg-white/5">FastAPI</span>
          <span className="px-3 py-1 rounded-full bg-white/5">React</span>
          <span className="px-3 py-1 rounded-full bg-white/5">Explainable AI</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
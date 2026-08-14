const SensorInput = ({ label, unit, value, onChange, min, max, step = 0.1 }) => {
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <label className="text-sm text-[#8B97C4]">{label}</label>
        <span className="text-sm font-medium text-[#EAF0FF]">
          {value} <span className="text-[#8B97C4]">{unit}</span>
        </span>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-1.5 rounded-full appearance-none bg-white/10 accent-[#3D6BFF] cursor-pointer"
      />

      <input
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        className="w-full px-3 py-2 rounded-lg bg-[#05070E]/60 border border-white/10 text-[#EAF0FF] text-sm focus:outline-none focus:border-[#3D6BFF]/50"
      />
    </div>
  );
};

export default SensorInput;
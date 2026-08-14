import { useState } from "react";
import { Loader2, Play } from "lucide-react";
import SensorInput from "./SensorInput";

const DiagnosticForm = ({ onPredict, isLoading }) => {
  const [formData, setFormData] = useState({
    Type: "L",
    air_temperature: 298.1,
    process_temperature: 308.6,
    rotational_speed: 1551,
    torque: 42.8,
    tool_wear: 0,
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onPredict(formData);
  };

  return (
    <section id="diagnostics" className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#EAF0FF] mb-3">
            Machine Diagnostic Console
          </h2>
          <p className="text-[#8B97C4]">
            Enter current machine sensor readings to evaluate failure risk.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-8 rounded-3xl bg-[rgba(19,31,64,0.55)] border border-white/10 backdrop-blur-xl shadow-2xl"
        >
          {/* Machine Type */}
          <div className="mb-8">
            <label className="block text-sm text-[#8B97C4] mb-3">Machine Type</label>
            <div className="flex gap-3">
              {["L", "M", "H"].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => handleChange("Type", type)}
                  className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${
                    formData.Type === type
                      ? "bg-[#3D6BFF] text-white shadow-lg shadow-[#3D6BFF]/25"
                      : "bg-white/5 text-[#8B97C4] hover:bg-white/10"
                  }`}
                >
                  {type === "L" ? "Low (L)" : type === "M" ? "Medium (M)" : "High (H)"}
                </button>
              ))}
            </div>
          </div>

          {/* Sensor Inputs */}
          <div className="grid md:grid-cols-2 gap-8 mb-10">
            <SensorInput
              label="Air Temperature"
              unit="K"
              value={formData.air_temperature}
              onChange={(v) => handleChange("air_temperature", v)}
              min={295}
              max={305}
              step={0.1}
            />
            <SensorInput
              label="Process Temperature"
              unit="K"
              value={formData.process_temperature}
              onChange={(v) => handleChange("process_temperature", v)}
              min={305}
              max={315}
              step={0.1}
            />
            <SensorInput
              label="Rotational Speed"
              unit="RPM"
              value={formData.rotational_speed}
              onChange={(v) => handleChange("rotational_speed", v)}
              min={1200}
              max={2800}
              step={1}
            />
            <SensorInput
              label="Torque"
              unit="Nm"
              value={formData.torque}
              onChange={(v) => handleChange("torque", v)}
              min={5}
              max={80}
              step={0.1}
            />
            <SensorInput
              label="Tool Wear"
              unit="min"
              value={formData.tool_wear}
              onChange={(v) => handleChange("tool_wear", v)}
              min={0}
              max={250}
              step={1}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-[#3D6BFF] to-[#35E1C7] text-white font-semibold text-lg flex items-center justify-center gap-3 hover:opacity-90 transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-[#3D6BFF]/20"
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin" size={22} />
                Analyzing machine signals...
              </>
            ) : (
              <>
                <Play size={20} />
                Run Diagnostics
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
};

export default DiagnosticForm;
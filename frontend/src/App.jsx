import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyMaintenance from "./components/WhyMaintenance";
import DiagnosticForm from "./components/DiagnosticForm";
import PredictionResult from "./components/PredictionResult";
import ShapExplanation from "./components/ShapExplanation";
import MaintenanceAdvisor from "./components/MaintenanceAdvisor";
import Footer from "./components/Footer";
import { runPrediction } from "./services/predictionApi";

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [formData, setFormData] = useState(null);
  const [error, setError] = useState(null);

  const handlePredict = async (data) => {
    setIsLoading(true);
    setError(null);
    setFormData(data);

    try {
      const prediction = await runPrediction(data);
      setResult(prediction);

      // Smooth scroll to results
      setTimeout(() => {
        document.getElementById("diagnostics")?.scrollIntoView({ behavior: "smooth", block: "end" });
      }, 100);
    } catch (err) {
      setError("Failed to get prediction. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#05070E]">
      <Navbar />
      <Hero />
      <WhyMaintenance />
      <DiagnosticForm onPredict={handlePredict} isLoading={isLoading} />

      {error && (
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm">
            {error}
          </div>
        </div>
      )}

      <PredictionResult result={result} formData={formData} />
      <ShapExplanation shapExplanation={result?.shap_explanation} />
      <MaintenanceAdvisor riskLevel={result?.risk_level} />
      <Footer />
    </div>
  );
}

export default App;
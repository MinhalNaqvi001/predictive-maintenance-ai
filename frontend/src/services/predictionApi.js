// ============================================
// Real API call to FastAPI backend
// ============================================

const API_URL = import.meta.env.VITE_API_URL 
  ? `${import.meta.env.VITE_API_URL}/api/v1/predict`
  : "http://127.0.0.1:8000/api/v1/predict";

export const runPrediction = async (sensorData) => {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(sensorData),
    });

    if (!response.ok) {
      throw new Error("Prediction request failed");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Prediction error:", error);
    throw error;
  }
};
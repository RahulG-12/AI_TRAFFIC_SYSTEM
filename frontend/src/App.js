import React, { useState, useCallback } from "react";
import Header from "./components/Header";
import ImageUpload from "./components/ImageUpload";
import AnalysisDashboard from "./components/AnalysisDashboard";
import StrategyPanel from "./components/StrategyPanel";
import LoadingOverlay from "./components/LoadingOverlay";
import "./styles/App.css";

function App() {
  const [analysisState, setAnalysisState] = useState({
    status: "idle", // idle | uploading | analyzing | complete | error
    data: null,
    error: null,
    imagePreview: null,
  });

  const handleImageAnalysis = useCallback(async (imageData, mimeType, previewUrl) => {
    setAnalysisState({
      status: "analyzing",
      data: null,
      error: null,
      imagePreview: previewUrl,
    });

    try {
      const response = await fetch("/api/traffic/analyze-base64", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageData, mimeType }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Analysis failed");
      }

      setAnalysisState((prev) => ({
        ...prev,
        status: "complete",
        data: result.analysis,
      }));
    } catch (err) {
      setAnalysisState((prev) => ({
        ...prev,
        status: "error",
        error: err.message,
      }));
    }
  }, []);

  const handleReset = useCallback(() => {
    setAnalysisState({ status: "idle", data: null, error: null, imagePreview: null });
  }, []);

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        {analysisState.status === "analyzing" && (
          <LoadingOverlay message="Nova AI is analyzing your traffic scene..." />
        )}

        {(analysisState.status === "idle" || analysisState.status === "error") && (
          <ImageUpload
            onAnalyze={handleImageAnalysis}
            error={analysisState.error}
          />
        )}

        {analysisState.status === "complete" && analysisState.data && (
          <div className="results-layout">
            <AnalysisDashboard
              analysis={analysisState.data}
              imagePreview={analysisState.imagePreview}
              onReset={handleReset}
            />
            <StrategyPanel analysisData={analysisState.data} />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

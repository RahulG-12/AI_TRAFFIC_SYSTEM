import React, { useEffect, useState } from "react";

const ANALYSIS_STEPS = [
  { id: 1, label: "Transmitting image to Amazon Bedrock", duration: 1500 },
  { id: 2, label: "Nova Pro processing visual scene", duration: 2500 },
  { id: 3, label: "Detecting vehicle density & patterns", duration: 2000 },
  { id: 4, label: "Identifying congestion root causes", duration: 2000 },
  { id: 5, label: "Generating optimization recommendations", duration: 1500 },
  { id: 6, label: "Computing environmental impact scores", duration: 1000 },
];

const LoadingOverlay = ({ message }) => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    let elapsed = 0;
    const timers = ANALYSIS_STEPS.map((step, i) => {
      const timer = setTimeout(() => {
        setCurrentStep(i + 1);
      }, elapsed);
      elapsed += step.duration;
      return timer;
    });

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "60vh",
        gap: 40,
        padding: "60px 20px",
        animation: "fadeInUp 0.4s ease",
      }}
    >
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes radar-pulse {
          0% { transform: scale(0.5); opacity: 1; }
          100% { transform: scale(2); opacity: 0; }
        }

        @keyframes rotate {
          to { transform: rotate(360deg); }
        }

        .loading-radar {
          position: relative;
          width: 80px;
          height: 80px;
        }

        .radar-ring {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 1px solid rgba(0,212,255,0.4);
          animation: radar-pulse 2s ease-out infinite;
        }

        .radar-ring:nth-child(2) { animation-delay: 0.7s; }
        .radar-ring:nth-child(3) { animation-delay: 1.4s; }

        .radar-center {
          position: absolute;
          inset: 20px;
          border-radius: 50%;
          background: rgba(0,212,255,0.1);
          border: 1px solid rgba(0,212,255,0.6);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .steps-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
          width: 100%;
          max-width: 440px;
        }

        .step-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 14px;
          border-radius: 6px;
          background: rgba(0,0,0,0.2);
          border: 1px solid rgba(255,255,255,0.04);
          transition: all 0.3s ease;
        }

        .step-row.done {
          background: rgba(0,212,255,0.04);
          border-color: rgba(0,212,255,0.12);
        }

        .step-row.active {
          background: rgba(0,212,255,0.06);
          border-color: rgba(0,212,255,0.25);
          box-shadow: 0 0 12px rgba(0,212,255,0.08);
        }

        .step-icon {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          font-size: 10px;
        }

        .step-label {
          font-size: 13px;
          flex: 1;
          transition: color 0.3s;
        }
      `}</style>

      <div className="loading-radar">
        <div className="radar-ring" />
        <div className="radar-ring" />
        <div className="radar-ring" />
        <div className="radar-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="#00d4ff" strokeWidth="1.5"/>
            <path d="M2 17l10 5 10-5" stroke="#00d4ff" strokeWidth="1.5" opacity="0.6"/>
            <path d="M2 12l10 5 10-5" stroke="#00d4ff" strokeWidth="1.5" opacity="0.3"/>
          </svg>
        </div>
      </div>

      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontFamily: "Syne, sans-serif",
            fontSize: "20px",
            fontWeight: 800,
            color: "#e8edf5",
            marginBottom: 6,
          }}
        >
          Analyzing Traffic Scene
        </div>
        <div
          style={{
            fontFamily: "Space Mono, monospace",
            fontSize: "11px",
            color: "#00d4ff",
            letterSpacing: "0.1em",
            opacity: 0.8,
          }}
        >
          AMAZON NOVA PRO · MULTIMODAL AI
        </div>
      </div>

      <div className="steps-list">
        {ANALYSIS_STEPS.map((step, i) => {
          const isDone = i < currentStep;
          const isActive = i === currentStep;
          return (
            <div
              key={step.id}
              className={`step-row ${isDone ? "done" : ""} ${isActive ? "active" : ""}`}
            >
              <div
                className="step-icon"
                style={{
                  background: isDone
                    ? "rgba(0,255,136,0.15)"
                    : isActive
                    ? "rgba(0,212,255,0.15)"
                    : "rgba(255,255,255,0.04)",
                  border: `1px solid ${isDone ? "rgba(0,255,136,0.3)" : isActive ? "rgba(0,212,255,0.3)" : "rgba(255,255,255,0.06)"}`,
                }}
              >
                {isDone ? (
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17l-5-5" stroke="#00ff88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ) : isActive ? (
                  <div
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      border: "2px solid #00d4ff",
                      borderTopColor: "transparent",
                      animation: "rotate 0.8s linear infinite",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: "rgba(255,255,255,0.1)",
                    }}
                  />
                )}
              </div>
              <div
                className="step-label"
                style={{
                  color: isDone ? "#7a8ba8" : isActive ? "#e8edf5" : "#3d4f6b",
                  fontFamily: isActive ? "IBM Plex Sans, sans-serif" : undefined,
                  fontWeight: isActive ? 500 : undefined,
                }}
              >
                {step.label}
              </div>
              {isDone && (
                <div
                  style={{
                    fontFamily: "Space Mono, monospace",
                    fontSize: "9px",
                    color: "#00ff88",
                    opacity: 0.6,
                  }}
                >
                  DONE
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LoadingOverlay;

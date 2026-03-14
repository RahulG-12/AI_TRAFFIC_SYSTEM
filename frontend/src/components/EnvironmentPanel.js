import React from "react";

const EnvironmentPanel = ({ impact, carbonRating }) => {
  if (!impact) return null;

  const ratingColors = {
    A: "#00ff88",
    B: "#7acc00",
    C: "#ffaa00",
    D: "#ff6600",
    E: "#ff3355",
  };

  const impactColor = {
    minimal: "#00ff88",
    moderate: "#ffaa00",
    significant: "#ff6600",
    severe: "#ff3355",
  };

  const color = impactColor[impact.co2_impact_level] || "#7a8ba8";

  return (
    <div
      style={{
        background: "rgba(0, 180, 100, 0.04)",
        border: "1px solid rgba(0, 180, 100, 0.12)",
        borderRadius: 12,
        padding: 16,
      }}
    >
      <style>{`
        .env-header {
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #5a7090;
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 14px;
        }

        .env-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .env-stat {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .env-label {
          font-family: 'Space Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #5a7090;
        }

        .env-value {
          font-family: 'Syne', sans-serif;
          font-size: 14px;
          font-weight: 700;
          text-transform: capitalize;
        }

        .rating-circle {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          font-weight: 700;
          border: 2px solid;
        }

        .air-quality-text {
          grid-column: 1 / -1;
          font-size: 12px;
          color: #7a8ba8;
          line-height: 1.5;
          padding: 10px;
          background: rgba(0,0,0,0.2);
          border-radius: 6px;
          border-left: 2px solid #00b464;
        }
      `}</style>

      <div className="env-header">
        🌿 Environmental Impact
      </div>

      <div className="env-grid">
        <div className="env-stat">
          <div className="env-label">CO₂ Impact</div>
          <div className="env-value" style={{ color }}>{impact.co2_impact_level || "Unknown"}</div>
        </div>

        <div className="env-stat">
          <div className="env-label">Carbon Rating</div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {carbonRating && (
              <div
                className="rating-circle"
                style={{
                  color: ratingColors[carbonRating] || "#7a8ba8",
                  borderColor: ratingColors[carbonRating] || "#7a8ba8",
                  background: `${ratingColors[carbonRating] || "#7a8ba8"}15`,
                }}
              >
                {carbonRating}
              </div>
            )}
          </div>
        </div>

        {impact.estimated_idle_time_minutes != null && (
          <div className="env-stat">
            <div className="env-label">Est. Idle Time</div>
            <div className="env-value" style={{ color: "#ffaa00" }}>
              {impact.estimated_idle_time_minutes} min
            </div>
          </div>
        )}

        {impact.fuel_waste_estimate && (
          <div className="env-stat">
            <div className="env-label">Fuel Waste</div>
            <div className="env-value" style={{ color: "#ff8800", fontSize: "12px" }}>
              {impact.fuel_waste_estimate}
            </div>
          </div>
        )}

        {impact.air_quality_concern && (
          <div className="air-quality-text">
            <strong style={{color: "#5a8a70"}}>Air Quality: </strong>
            {impact.air_quality_concern}
          </div>
        )}
      </div>
    </div>
  );
};

export default EnvironmentPanel;

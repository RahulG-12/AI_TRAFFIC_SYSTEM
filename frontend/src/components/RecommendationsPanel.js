import React, { useState } from "react";

const PRIORITY_CONFIG = {
  immediate: {
    label: "IMMEDIATE",
    color: "#ff3355",
    bg: "rgba(255,51,85,0.08)",
    border: "rgba(255,51,85,0.2)",
    icon: "🚨",
  },
  short_term: {
    label: "SHORT TERM",
    color: "#ffaa00",
    bg: "rgba(255,170,0,0.08)",
    border: "rgba(255,170,0,0.2)",
    icon: "⏱️",
  },
  long_term: {
    label: "LONG TERM",
    color: "#00d4ff",
    bg: "rgba(0,212,255,0.06)",
    border: "rgba(0,212,255,0.15)",
    icon: "🏗️",
  },
};

const RecommendationsPanel = ({ recommendations }) => {
  const [filter, setFilter] = useState("all");

  const filtered =
    filter === "all"
      ? recommendations
      : recommendations.filter((r) => r.priority === filter);

  if (!recommendations || recommendations.length === 0) return null;

  return (
    <div
      style={{
        background: "#0d1424",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: 12,
        overflow: "hidden",
      }}
    >
      <style>{`
        .rec-header {
          padding: 14px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          background: rgba(0,0,0,0.2);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
        }

        .rec-title {
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #5a7090;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .filter-tabs {
          display: flex;
          gap: 6px;
        }

        .filter-tab {
          background: transparent;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 4px;
          padding: 4px 10px;
          font-family: 'Space Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #5a7090;
          cursor: pointer;
          transition: all 0.2s;
        }

        .filter-tab:hover, .filter-tab.active {
          border-color: rgba(0,212,255,0.3);
          color: #00d4ff;
          background: rgba(0,212,255,0.05);
        }

        .recs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 14px;
          padding: 20px;
        }

        .rec-card-new {
          background: #111929;
          border-radius: 8px;
          padding: 14px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          transition: all 0.2s ease;
          border: 1px solid rgba(255,255,255,0.04);
        }

        .rec-card-new:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        }

        .rec-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .rec-priority-tag {
          font-family: 'Space Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.12em;
          font-weight: 700;
          padding: 3px 8px;
          border-radius: 2px;
        }

        .rec-action-text {
          font-size: 13px;
          font-weight: 500;
          color: #e8edf5;
          line-height: 1.4;
          font-family: 'IBM Plex Sans', sans-serif;
        }

        .rec-details {
          display: flex;
          flex-direction: column;
          gap: 4px;
          margin-top: 4px;
          padding-top: 10px;
          border-top: 1px solid rgba(255,255,255,0.05);
        }

        .rec-detail-row {
          display: flex;
          align-items: flex-start;
          gap: 6px;
          font-size: 11px;
          color: #7a8ba8;
        }

        .rec-detail-label {
          color: #5a7090;
          font-family: 'Space Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.05em;
          min-width: 90px;
        }

        .rec-count {
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          color: #5a7090;
          padding: 0 20px 14px;
        }
      `}</style>

      <div className="rec-header">
        <div className="rec-title">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <path d="M9 11l3 3L22 4" stroke="#00d4ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" stroke="#00d4ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Optimization Recommendations
        </div>
        <div className="filter-tabs">
          {["all", "immediate", "short_term", "long_term"].map((f) => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f === "all" ? "All" : f.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      <div className="rec-count">
        Showing {filtered.length} of {recommendations.length} recommendations
      </div>

      <div className="recs-grid">
        {filtered.map((rec, i) => {
          const config =
            PRIORITY_CONFIG[rec.priority] || PRIORITY_CONFIG.long_term;
          return (
            <div
              className="rec-card-new"
              key={i}
              style={{
                borderColor: config.border,
                background: config.bg,
              }}
            >
              <div className="rec-top">
                <span
                  className="rec-priority-tag"
                  style={{
                    color: config.color,
                    background: `${config.bg}`,
                    border: `1px solid ${config.border}`,
                  }}
                >
                  {config.icon} {config.label}
                </span>
              </div>
              <div className="rec-action-text">{rec.action}</div>
              {(rec.expected_improvement || rec.implementation_time) && (
                <div className="rec-details">
                  {rec.expected_improvement && (
                    <div className="rec-detail-row">
                      <span className="rec-detail-label">EXPECTED IMPACT</span>
                      <span style={{ color: config.color }}>{rec.expected_improvement}</span>
                    </div>
                  )}
                  {rec.implementation_time && (
                    <div className="rec-detail-row">
                      <span className="rec-detail-label">TIMELINE</span>
                      <span>{rec.implementation_time}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecommendationsPanel;

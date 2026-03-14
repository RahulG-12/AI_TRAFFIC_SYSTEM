import React from "react";
import CongestionGauge from "./CongestionGauge";
import RecommendationsPanel from "./RecommendationsPanel";
import EnvironmentPanel from "./EnvironmentPanel";

const AnalysisDashboard = ({ analysis, imagePreview, onReset }) => {
  const lvl = analysis?.congestion_level || "Unknown";
  const score = analysis?.congestion_score || 0;
  const density = analysis?.vehicle_density_estimate || {};
  const road = analysis?.road_analysis || {};
  const meta = analysis?.metadata || {};

  const severityClass =
    lvl === "High" ? "severity-high" : lvl === "Medium" ? "severity-medium" : "severity-low";

  return (
    <div className="dashboard" style={{animation: "fadeInUp 0.5s ease"}}>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .dashboard { display: flex; flex-direction: column; gap: 20px; }

        .dash-top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
        }

        .dash-title-group { display: flex; align-items: center; gap: 12px; }

        .dash-title {
          font-family: 'Syne', sans-serif;
          font-size: 22px;
          font-weight: 800;
          color: #e8edf5;
        }

        .dash-subtitle {
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          color: #5a7090;
          margin-top: 2px;
        }

        .dash-actions { display: flex; gap: 8px; }

        .btn-reset {
          background: transparent;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 6px;
          padding: 8px 16px;
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          color: #7a8ba8;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .btn-reset:hover {
          border-color: rgba(0,212,255,0.3);
          color: #00d4ff;
        }

        .main-grid {
          display: grid;
          grid-template-columns: 380px 1fr;
          gap: 20px;
        }

        @media (max-width: 900px) {
          .main-grid { grid-template-columns: 1fr; }
        }

        .left-col { display: flex; flex-direction: column; gap: 16px; }
        .right-col { display: flex; flex-direction: column; gap: 16px; }

        /* Image Panel */
        .image-panel {
          background: #0d1424;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 12px;
          overflow: hidden;
        }

        .image-panel img {
          width: 100%;
          display: block;
          max-height: 240px;
          object-fit: cover;
        }

        .image-panel-footer {
          padding: 10px 14px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(0,0,0,0.3);
        }

        .analyzed-tag {
          font-family: 'Space Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #5a7090;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .analyzed-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #00ff88;
        }

        /* Summary Panel */
        .summary-panel {
          background: #0d1424;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 12px;
          padding: 16px;
        }

        .summary-header {
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #5a7090;
          margin-bottom: 10px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .summary-text {
          font-size: 14px;
          line-height: 1.65;
          color: #a8b8cc;
        }

        /* Road Info */
        .road-panel {
          background: #0d1424;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 12px;
          padding: 16px;
        }

        .road-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: 12px;
        }

        .road-stat {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .road-stat-label {
          font-family: 'Space Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #5a7090;
        }

        .road-stat-value {
          font-family: 'Syne', sans-serif;
          font-size: 15px;
          font-weight: 700;
          color: #e8edf5;
        }

        /* Causes Panel */
        .causes-panel {
          background: #0d1424;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 12px;
          padding: 16px;
        }

        .causes-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 12px;
        }

        .cause-item {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          padding: 8px 12px;
          background: rgba(255,51,85,0.05);
          border: 1px solid rgba(255,51,85,0.1);
          border-radius: 6px;
          font-size: 13px;
          color: #c8bfbf;
          line-height: 1.4;
        }

        .cause-bullet {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #ff3355;
          margin-top: 5px;
          flex-shrink: 0;
        }

        /* Emergency badge */
        .emergency-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.08em;
          padding: 3px 10px;
          border-radius: 3px;
          font-weight: 700;
        }

        .emergency-clear { color: #00ff88; background: rgba(0,255,136,0.08); border: 1px solid rgba(0,255,136,0.2); }
        .emergency-partial { color: #ffaa00; background: rgba(255,170,0,0.08); border: 1px solid rgba(255,170,0,0.2); }
        .emergency-blocked { color: #ff3355; background: rgba(255,51,85,0.08); border: 1px solid rgba(255,51,85,0.2); }

        .panel-section-header {
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #5a7090;
          display: flex;
          align-items: center;
          gap: 8px;
        }
      `}</style>

      {/* Top Bar */}
      <div className="dash-top-bar">
        <div>
          <div className="dash-title-group">
            <div className="dash-title">Analysis Complete</div>
            <div className={`severity-badge ${severityClass}`}>
              {meta.severity_badge || lvl.toUpperCase()}
            </div>
          </div>
          <div className="dash-subtitle">
            {meta.analyzed_at ? new Date(meta.analyzed_at).toLocaleString() : ""} · Model: {meta.model_used || "amazon.nova-pro-v1:0"}
          </div>
        </div>
        <div className="dash-actions">
          <button className="btn-reset" onClick={onReset}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <path d="M3 12a9 9 0 109-9 9.75 9.75 0 00-6.74 2.74L3 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3 3v5h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            New Analysis
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="main-grid">
        {/* Left: Image + Gauge */}
        <div className="left-col">
          {imagePreview && (
            <div className="image-panel">
              <img src={imagePreview} alt="Analyzed traffic" />
              <div className="image-panel-footer">
                <div className="analyzed-tag">
                  <div className="analyzed-dot" />
                  AI Analyzed
                </div>
                <div style={{fontFamily: "Space Mono", fontSize: "10px", color: "#5a7090"}}>
                  {density.total_vehicles_visible || "?"} vehicles detected
                </div>
              </div>
            </div>
          )}

          <CongestionGauge level={lvl} score={score} estimatedDelay={meta.estimated_delay_minutes} />

          {/* Road Info */}
          <div className="road-panel">
            <div className="panel-section-header">🛣️ Road Analysis</div>
            <div className="road-grid">
              {[
                { label: "Intersection Type", value: road.intersection_type || "Unknown" },
                { label: "Lanes Detected", value: road.lane_count_estimate ? `${road.lane_count_estimate} lanes` : "Unknown" },
                { label: "Lane Utilization", value: road.lane_utilization || "Unknown" },
                { label: "Pedestrian Activity", value: road.pedestrian_activity || "Unknown" },
              ].map((s) => (
                <div className="road-stat" key={s.label}>
                  <div className="road-stat-label">{s.label}</div>
                  <div className="road-stat-value" style={{fontSize: "13px", textTransform: "capitalize"}}>{s.value}</div>
                </div>
              ))}
            </div>
            {analysis?.emergency_access_rating && (
              <div style={{marginTop: "12px", display: "flex", alignItems: "center", gap: "8px"}}>
                <span className="road-stat-label" style={{fontSize:"9px"}}>Emergency Access:</span>
                <span className={`emergency-badge ${
                  analysis.emergency_access_rating === "clear" ? "emergency-clear" :
                  analysis.emergency_access_rating === "partially_blocked" ? "emergency-partial" : "emergency-blocked"
                }`}>
                  {analysis.emergency_access_rating?.replace("_", " ").toUpperCase()}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Summary, Causes, Smart Insights */}
        <div className="right-col">
          {/* Summary */}
          {analysis?.analysis_summary && (
            <div className="summary-panel">
              <div className="summary-header">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" stroke="#00d4ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                AI Summary
              </div>
              <div className="summary-text">{analysis.analysis_summary}</div>
            </div>
          )}

          {/* Probable Causes */}
          {analysis?.probable_causes?.length > 0 && (
            <div className="causes-panel">
              <div className="panel-section-header">
                ⚠️ Root Cause Detection
              </div>
              <ul className="causes-list">
                {analysis.probable_causes.map((cause, i) => (
                  <li className="cause-item" key={i}>
                    <div className="cause-bullet" />
                    {cause}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Smart City Insights */}
          {analysis?.smart_city_insights?.length > 0 && (
            <div className="causes-panel" style={{borderColor: "rgba(139,92,246,0.15)", background: "rgba(139,92,246,0.03)"}}>
              <div className="panel-section-header" style={{color: "#a78bfa"}}>
                🏙️ Smart City Insights
              </div>
              <ul className="causes-list">
                {analysis.smart_city_insights.map((insight, i) => (
                  <li className="cause-item" key={i} style={{borderColor: "rgba(139,92,246,0.15)", background: "rgba(139,92,246,0.05)"}}>
                    <div className="cause-bullet" style={{background: "#8b5cf6"}} />
                    {insight}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <EnvironmentPanel impact={analysis?.environmental_impact} carbonRating={meta.carbon_footprint_rating} />
        </div>
      </div>

      {/* Full-width Recommendations */}
      <RecommendationsPanel recommendations={analysis?.recommendations || []} />
    </div>
  );
};

export default AnalysisDashboard;

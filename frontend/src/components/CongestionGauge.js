import React, { useEffect, useState } from "react";

const CongestionGauge = ({ level, score, estimatedDelay }) => {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedScore(score);
    }, 300);
    return () => clearTimeout(timer);
  }, [score]);

  const color =
    level === "High" ? "#ff3355" : level === "Medium" ? "#ffaa00" : "#00ff88";

  const bgColor =
    level === "High"
      ? "rgba(255,51,85,0.08)"
      : level === "Medium"
      ? "rgba(255,170,0,0.08)"
      : "rgba(0,255,136,0.08)";

  // SVG arc gauge
  const radius = 60;
  const cx = 90;
  const cy = 90;
  const startAngle = -210;
  const endAngle = 30;
  const totalAngle = endAngle - startAngle;
  const filledAngle = (animatedScore / 100) * totalAngle;

  const polarToCartesian = (cx, cy, r, angleDeg) => {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    };
  };

  const describeArc = (cx, cy, r, startAngle, endAngle) => {
    const start = polarToCartesian(cx, cy, r, endAngle);
    const end = polarToCartesian(cx, cy, r, startAngle);
    const largeArc = endAngle - startAngle <= 180 ? "0" : "1";
    return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`;
  };

  const trackPath = describeArc(cx, cy, radius, startAngle, endAngle);
  const fillPath = describeArc(cx, cy, radius, startAngle, startAngle + filledAngle);

  return (
    <div
      style={{
        background: bgColor,
        border: `1px solid ${color}22`,
        borderRadius: 12,
        padding: "20px 16px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
      }}
    >
      <style>{`
        .gauge-score-path {
          transition: stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
      `}</style>

      <div
        style={{
          fontFamily: "Space Mono",
          fontSize: "10px",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: "#5a7090",
          marginBottom: 4,
        }}
      >
        Congestion Score
      </div>

      <svg viewBox="0 0 180 140" width="180" height="140">
        {/* Track */}
        <path
          d={trackPath}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Fill */}
        <path
          d={fillPath}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 6px ${color}88)`, transition: "d 1.2s cubic-bezier(0.4,0,0.2,1)" }}
        />
        {/* Score number */}
        <text
          x={cx}
          y={cy + 10}
          textAnchor="middle"
          fontSize="32"
          fontWeight="800"
          fontFamily="Syne, sans-serif"
          fill={color}
        >
          {Math.round(animatedScore)}
        </text>
        <text
          x={cx}
          y={cy + 28}
          textAnchor="middle"
          fontSize="10"
          fontFamily="Space Mono, monospace"
          fill="#5a7090"
          letterSpacing="2"
        >
          / 100
        </text>

        {/* Min/Max labels */}
        <text x="22" y="125" fontSize="9" fontFamily="Space Mono" fill="#3d4f6b">0</text>
        <text x="150" y="125" fontSize="9" fontFamily="Space Mono" fill="#3d4f6b">100</text>
      </svg>

      <div
        style={{
          fontFamily: "Syne, sans-serif",
          fontSize: "18px",
          fontWeight: 800,
          color,
          letterSpacing: "0.05em",
        }}
      >
        {level?.toUpperCase()} CONGESTION
      </div>

      {estimatedDelay != null && (
        <div
          style={{
            fontFamily: "Space Mono",
            fontSize: "11px",
            color: "#7a8ba8",
            marginTop: 4,
          }}
        >
          Est. delay: ~{estimatedDelay} min
        </div>
      )}

      {/* Color scale bar */}
      <div
        style={{
          width: "100%",
          height: "4px",
          borderRadius: "2px",
          background: "linear-gradient(to right, #00ff88, #ffaa00, #ff3355)",
          marginTop: "12px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-3px",
            left: `${Math.min(animatedScore, 100)}%`,
            transform: "translateX(-50%)",
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            background: color,
            border: "2px solid #080d1a",
            boxShadow: `0 0 6px ${color}`,
            transition: "left 1.2s cubic-bezier(0.4,0,0.2,1)",
          }}
        />
      </div>
    </div>
  );
};

export default CongestionGauge;

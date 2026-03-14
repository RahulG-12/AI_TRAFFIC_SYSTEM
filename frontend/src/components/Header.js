import React from "react";

const Header = () => {
  const now = new Date();
  const timeStr = now.toLocaleTimeString("en-US", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const dateStr = now.toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <header className="site-header">
      <style>{`
        .site-header {
          background: rgba(8, 13, 26, 0.95);
          border-bottom: 1px solid rgba(0, 212, 255, 0.15);
          backdrop-filter: blur(20px);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .header-inner {
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 40px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .header-brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .brand-icon {
          width: 36px;
          height: 36px;
          border: 1px solid rgba(0, 212, 255, 0.4);
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0, 212, 255, 0.08);
          position: relative;
        }

        .brand-icon::after {
          content: '';
          position: absolute;
          inset: -1px;
          border-radius: 6px;
          background: radial-gradient(circle at 50% 50%, rgba(0,212,255,0.15), transparent);
        }

        .brand-text h1 {
          font-family: 'Syne', sans-serif;
          font-size: 16px;
          font-weight: 800;
          letter-spacing: 0.02em;
          color: #e8edf5;
          line-height: 1;
        }

        .brand-text p {
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          color: rgba(0, 212, 255, 0.6);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-top: 2px;
        }

        .header-meta {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .status-indicator {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          color: #5a7090;
        }

        .status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #00ff88;
          box-shadow: 0 0 8px rgba(0,255,136,0.6);
          animation: blink 2s ease-in-out infinite;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }

        .header-time {
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          color: #7a8ba8;
          letter-spacing: 0.05em;
        }

        .nova-badge {
          background: rgba(139, 92, 246, 0.1);
          border: 1px solid rgba(139, 92, 246, 0.3);
          border-radius: 4px;
          padding: 3px 10px;
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          color: #a78bfa;
          letter-spacing: 0.1em;
          font-weight: 700;
        }

        @media (max-width: 768px) {
          .header-inner { padding: 0 16px; }
          .header-time, .nova-badge { display: none; }
        }
      `}</style>

      <div className="header-inner">
        <div className="header-brand">
          <div className="brand-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="#00d4ff" strokeWidth="1.5" strokeLinejoin="round"/>
              <path d="M2 17l10 5 10-5" stroke="#00d4ff" strokeWidth="1.5" strokeLinejoin="round"/>
              <path d="M2 12l10 5 10-5" stroke="rgba(0,212,255,0.5)" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="brand-text">
            <h1>TRAFFIC INTELLIGENCE</h1>
            <p>Powered by Amazon Nova AI</p>
          </div>
        </div>

        <div className="header-meta">
          <div className="status-indicator">
            <div className="status-dot"></div>
            <span>SYSTEM ONLINE</span>
          </div>
          <div className="header-time">{dateStr}</div>
          <div className="nova-badge">NOVA PRO</div>
        </div>
      </div>
    </header>
  );
};

export default Header;

import React, { useState, useRef, useCallback } from "react";

const DEMO_PROMPTS = [
  "Analyze this busy intersection for peak hour congestion",
  "Identify bottlenecks causing rush hour slowdowns",
  "Assess emergency vehicle access on this road",
];

const ImageUpload = ({ onAnalyze, error }) => {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState(null);
  const [imageData, setImageData] = useState(null);
  const [mimeType, setMimeType] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef(null);

  const processFile = useCallback((file) => {
    if (!file || !file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target.result);
      setImageData(e.target.result);
      setMimeType(file.type);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setDragActive(false);
      const file = e.dataTransfer.files[0];
      processFile(file);
    },
    [processFile]
  );

  const handleFileChange = useCallback(
    (e) => {
      processFile(e.target.files[0]);
    },
    [processFile]
  );

  const handleAnalyze = async () => {
    if (!imageData || !mimeType) return;
    setIsLoading(true);
    await onAnalyze(imageData, mimeType, preview);
    setIsLoading(false);
  };

  const handleDemoSample = () => {
    // In a real demo, load a sample traffic image
    alert("Demo mode: Please upload an actual traffic image to test with Amazon Nova API");
  };

  return (
    <div className="upload-page">
      <style>{`
        .upload-page {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 60px 20px;
          gap: 40px;
          animation: fadeInUp 0.5s ease;
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .upload-hero {
          text-align: center;
          max-width: 600px;
        }

        .hero-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: rgba(0, 212, 255, 0.7);
          background: rgba(0, 212, 255, 0.06);
          border: 1px solid rgba(0, 212, 255, 0.2);
          padding: 4px 12px;
          border-radius: 2px;
          margin-bottom: 20px;
        }

        .hero-title {
          font-family: 'Syne', sans-serif;
          font-size: 42px;
          font-weight: 800;
          line-height: 1.1;
          color: #e8edf5;
          margin-bottom: 16px;
        }

        .hero-title span {
          color: #00d4ff;
        }

        .hero-desc {
          font-size: 15px;
          color: #7a8ba8;
          line-height: 1.7;
          max-width: 480px;
          margin: 0 auto;
        }

        .upload-area {
          width: 100%;
          max-width: 700px;
        }

        .dropzone {
          border: 1px dashed rgba(0, 212, 255, 0.25);
          border-radius: 12px;
          padding: 60px 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          cursor: pointer;
          transition: all 0.25s ease;
          background: rgba(0, 212, 255, 0.02);
          position: relative;
          overflow: hidden;
        }

        .dropzone::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at 50% 0%, rgba(0,212,255,0.04) 0%, transparent 70%);
          opacity: 0;
          transition: opacity 0.3s;
        }

        .dropzone:hover::before,
        .dropzone.active::before { opacity: 1; }

        .dropzone:hover,
        .dropzone.active {
          border-color: rgba(0, 212, 255, 0.5);
          background: rgba(0, 212, 255, 0.04);
        }

        .dropzone.active {
          box-shadow: 0 0 30px rgba(0, 212, 255, 0.1);
        }

        .dropzone-icon {
          width: 56px;
          height: 56px;
          border: 1px solid rgba(0, 212, 255, 0.3);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0, 212, 255, 0.06);
        }

        .dropzone-text h3 {
          font-family: 'Syne', sans-serif;
          font-size: 18px;
          font-weight: 700;
          color: #e8edf5;
          text-align: center;
          margin-bottom: 6px;
        }

        .dropzone-text p {
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          color: #5a7090;
          text-align: center;
          letter-spacing: 0.05em;
        }

        .preview-container {
          width: 100%;
          max-width: 700px;
        }

        .preview-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .preview-label {
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #5a7090;
        }

        .preview-change {
          background: transparent;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 4px;
          padding: 4px 10px;
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          color: #7a8ba8;
          cursor: pointer;
          transition: all 0.2s;
        }

        .preview-change:hover {
          border-color: rgba(0,212,255,0.3);
          color: #00d4ff;
        }

        .preview-image {
          width: 100%;
          max-height: 400px;
          object-fit: cover;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.08);
          display: block;
        }

        .analyze-section {
          display: flex;
          gap: 12px;
          margin-top: 16px;
        }

        .btn-analyze {
          flex: 1;
          background: #00d4ff;
          color: #050810;
          border: none;
          border-radius: 6px;
          padding: 14px 24px;
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.2s;
        }

        .btn-analyze:hover:not(:disabled) {
          background: white;
          box-shadow: 0 0 24px rgba(0,212,255,0.4);
          transform: translateY(-1px);
        }

        .btn-analyze:disabled {
          opacity: 0.4;
          cursor: not-allowed;
          transform: none;
        }

        .loading-dots {
          display: flex;
          gap: 4px;
        }

        .loading-dots span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: currentColor;
          animation: dot-pulse 1.2s ease-in-out infinite;
        }

        .loading-dots span:nth-child(2) { animation-delay: 0.2s; }
        .loading-dots span:nth-child(3) { animation-delay: 0.4s; }

        @keyframes dot-pulse {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1); }
        }

        .error-alert {
          width: 100%;
          max-width: 700px;
          background: rgba(255, 51, 85, 0.08);
          border: 1px solid rgba(255, 51, 85, 0.25);
          border-radius: 8px;
          padding: 12px 16px;
          display: flex;
          gap: 10px;
          align-items: flex-start;
          font-size: 13px;
          color: #ff8899;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          max-width: 700px;
          width: 100%;
        }

        .feature-card {
          background: rgba(13, 20, 36, 0.8);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 8px;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .feature-icon {
          font-size: 20px;
        }

        .feature-title {
          font-family: 'Syne', sans-serif;
          font-size: 13px;
          font-weight: 700;
          color: #e8edf5;
        }

        .feature-desc {
          font-size: 12px;
          color: #5a7090;
          line-height: 1.5;
        }

        @media (max-width: 640px) {
          .hero-title { font-size: 28px; }
          .features-grid { grid-template-columns: 1fr; }
          .dropzone { padding: 40px 20px; }
        }
      `}</style>

      {!preview ? (
        <>
          <div className="upload-hero">
            <div className="hero-tag">
              <svg width="8" height="8" viewBox="0 0 8 8">
                <circle cx="4" cy="4" r="4" fill="#00d4ff"/>
              </svg>
              AI-Powered Urban Traffic Analysis
            </div>
            <h1 className="hero-title">
              Decode Traffic <span>Intelligence</span>
            </h1>
            <p className="hero-desc">
              Upload any road or intersection image. Amazon Nova multimodal AI
              delivers expert-grade congestion analysis, root cause detection,
              and actionable optimization strategies in seconds.
            </p>
          </div>

          <div className="upload-area">
            <div
              className={`dropzone ${dragActive ? "active" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="dropzone-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" stroke="#00d4ff" strokeWidth="1.5" strokeLinecap="round"/>
                  <polyline points="17 8 12 3 7 8" stroke="#00d4ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <line x1="12" y1="3" x2="12" y2="15" stroke="#00d4ff" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="dropzone-text">
                <h3>Drop traffic image here</h3>
                <p>JPEG / PNG / WEBP · MAX 10MB</p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleFileChange}
              />
            </div>
          </div>

          <div className="features-grid">
            {[
              { icon: "🔍", title: "Multimodal Analysis", desc: "Nova AI reads vehicle density, lane usage, and road blockages" },
              { icon: "⚡", title: "Instant Insights", desc: "Root cause detection with congestion scoring in under 10 seconds" },
              { icon: "🗺️", title: "Action Plans", desc: "Smart recommendations for signal timing, diversions, and more" },
            ].map((f) => (
              <div className="feature-card" key={f.title}>
                <div className="feature-icon">{f.icon}</div>
                <div className="feature-title">{f.title}</div>
                <div className="feature-desc">{f.desc}</div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="preview-container">
          <div className="preview-header">
            <span className="preview-label">📸 Image Ready for Analysis</span>
            <button className="preview-change" onClick={() => { setPreview(null); setImageData(null); }}>
              Change Image
            </button>
          </div>
          <img src={preview} alt="Traffic scene" className="preview-image" />
          <div className="analyze-section">
            <button
              className="btn-analyze"
              onClick={handleAnalyze}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  Analyzing
                  <div className="loading-dots">
                    <span/><span/><span/>
                  </div>
                </>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  Analyze with Amazon Nova AI
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="error-alert">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{flexShrink:0,marginTop:1}}>
            <circle cx="12" cy="12" r="10" stroke="#ff3355" strokeWidth="1.5"/>
            <line x1="15" y1="9" x2="9" y2="15" stroke="#ff3355" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="9" y1="9" x2="15" y2="15" stroke="#ff3355" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <div>
            <strong>Analysis Failed:</strong> {error}
            <br/>
            <small style={{color:'#7a8ba8'}}>Check your AWS credentials and Bedrock model access in the backend .env file.</small>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;

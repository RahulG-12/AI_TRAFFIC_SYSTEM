import React, { useState } from "react";

const SUGGESTED_QUESTIONS = [
  "How can congestion here be reduced during peak hours?",
  "What infrastructure improvements would have the most impact?",
  "What emergency management protocols should be activated?",
  "How would adaptive traffic signals help this intersection?",
  "What is the environmental impact reduction potential?",
];

const StrategyPanel = ({ analysisData }) => {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);
  const [streaming, setStreaming] = useState(false);

  const askQuestion = async (q) => {
    const activeQuestion = q || question;
    if (!activeQuestion.trim()) return;

    setIsLoading(true);
    setError(null);
    setResponse("");
    setStreaming(true);

    try {
      const res = await fetch("/api/traffic/strategy/stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          analysisData,
          question: activeQuestion,
        }),
      });

      if (!res.ok) throw new Error("Strategy request failed");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let fullResponse = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const lines = decoder.decode(value).split("\n");
        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.slice(6);
            if (data === "[DONE]") break;
            try {
              const parsed = JSON.parse(data);
              if (parsed.text) {
                fullResponse += parsed.text;
                setResponse(fullResponse);
              }
              if (parsed.error) throw new Error(parsed.error);
            } catch {}
          }
        }
      }

      setHistory((prev) => [
        { question: activeQuestion, response: fullResponse, timestamp: new Date() },
        ...prev.slice(0, 4),
      ]);
      setQuestion("");
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
      setStreaming(false);
    }
  };

  const formatResponse = (text) => {
    // Basic markdown-like formatting
    return text
      .split("\n")
      .map((line, i) => {
        if (line.startsWith("## ")) {
          return <h3 key={i} style={{ color: "#00d4ff", fontFamily: "Syne", fontSize: "15px", fontWeight: 700, margin: "12px 0 6px" }}>{line.slice(3)}</h3>;
        }
        if (line.startsWith("# ")) {
          return <h2 key={i} style={{ color: "#e8edf5", fontFamily: "Syne", fontSize: "16px", fontWeight: 800, margin: "14px 0 8px" }}>{line.slice(2)}</h2>;
        }
        if (line.startsWith("- ") || line.startsWith("• ")) {
          return <li key={i} style={{ color: "#a8b8cc", fontSize: "13px", lineHeight: "1.6", marginLeft: "16px", marginBottom: "4px" }}>{line.slice(2)}</li>;
        }
        if (line.startsWith("**") && line.endsWith("**")) {
          return <strong key={i} style={{ color: "#e8edf5", display: "block", marginTop: "8px" }}>{line.slice(2, -2)}</strong>;
        }
        if (line.trim() === "") return <br key={i} />;
        return <p key={i} style={{ color: "#a8b8cc", fontSize: "13px", lineHeight: "1.65", margin: "4px 0" }}>{line}</p>;
      });
  };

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
        .strategy-header {
          padding: 14px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          background: rgba(0,0,0,0.2);
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .strategy-title {
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #5a7090;
        }

        .strategy-body { padding: 20px; }

        .strategy-desc {
          font-size: 13px;
          color: #7a8ba8;
          margin-bottom: 16px;
          line-height: 1.5;
        }

        .suggested-qs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 20px;
        }

        .suggested-q {
          background: rgba(0,212,255,0.04);
          border: 1px solid rgba(0,212,255,0.15);
          border-radius: 4px;
          padding: 6px 12px;
          font-size: 12px;
          color: #7aa8c8;
          cursor: pointer;
          transition: all 0.2s;
          font-family: 'IBM Plex Sans', sans-serif;
        }

        .suggested-q:hover {
          background: rgba(0,212,255,0.08);
          border-color: rgba(0,212,255,0.3);
          color: #00d4ff;
        }

        .question-input-area {
          display: flex;
          gap: 10px;
        }

        .question-input {
          flex: 1;
          background: rgba(0,0,0,0.3);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 6px;
          padding: 12px 16px;
          font-size: 14px;
          font-family: 'IBM Plex Sans', sans-serif;
          color: #e8edf5;
          outline: none;
          transition: border-color 0.2s;
        }

        .question-input::placeholder { color: #3d4f6b; }
        .question-input:focus { border-color: rgba(0,212,255,0.35); }

        .btn-ask {
          background: #00d4ff;
          color: #050810;
          border: none;
          border-radius: 6px;
          padding: 12px 20px;
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 6px;
          white-space: nowrap;
        }

        .btn-ask:hover:not(:disabled) {
          background: white;
          box-shadow: 0 0 20px rgba(0,212,255,0.3);
        }

        .btn-ask:disabled { opacity: 0.4; cursor: not-allowed; }

        .response-area {
          margin-top: 20px;
          background: rgba(0,0,0,0.2);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 8px;
          padding: 16px;
          min-height: 100px;
          animation: fadeInUp 0.3s ease;
        }

        .response-meta {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 12px;
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        .response-model-tag {
          font-family: 'Space Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.1em;
          color: rgba(139,92,246,0.8);
          background: rgba(139,92,246,0.08);
          border: 1px solid rgba(139,92,246,0.2);
          padding: 2px 8px;
          border-radius: 3px;
        }

        .cursor-blink {
          display: inline-block;
          width: 8px;
          height: 14px;
          background: #00d4ff;
          margin-left: 2px;
          vertical-align: middle;
          animation: blink-cursor 0.8s ease infinite;
        }

        @keyframes blink-cursor {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        .history-section {
          margin-top: 20px;
          border-top: 1px solid rgba(255,255,255,0.05);
          padding-top: 16px;
        }

        .history-label {
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #3d4f6b;
          margin-bottom: 10px;
        }

        .history-item {
          padding: 8px 12px;
          background: rgba(0,0,0,0.15);
          border-radius: 6px;
          margin-bottom: 6px;
          cursor: pointer;
          transition: background 0.2s;
        }

        .history-item:hover { background: rgba(0,212,255,0.04); }

        .history-q {
          font-size: 12px;
          color: #7a8ba8;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .error-box {
          margin-top: 12px;
          padding: 12px;
          background: rgba(255,51,85,0.06);
          border: 1px solid rgba(255,51,85,0.2);
          border-radius: 6px;
          font-size: 13px;
          color: #ff8899;
        }
      `}</style>

      <div className="strategy-header">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" fill="#8b5cf6" opacity="0.8"/>
        </svg>
        <div className="strategy-title">Traffic Strategy Generator · Nova Micro AI</div>
      </div>

      <div className="strategy-body">
        <div className="strategy-desc">
          Ask any question about this traffic scenario. The AI will generate expert-level
          optimization strategies based on the analysis above.
        </div>

        <div className="suggested-qs">
          {SUGGESTED_QUESTIONS.map((q) => (
            <button
              key={q}
              className="suggested-q"
              onClick={() => askQuestion(q)}
              disabled={isLoading}
            >
              {q}
            </button>
          ))}
        </div>

        <div className="question-input-area">
          <input
            className="question-input"
            type="text"
            placeholder="Ask a traffic strategy question..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && askQuestion()}
            disabled={isLoading}
          />
          <button
            className="btn-ask"
            onClick={() => askQuestion()}
            disabled={isLoading || !question.trim()}
          >
            {isLoading ? (
              <>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" style={{animation: "spin 1s linear infinite"}}>
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeDasharray="60" strokeDashoffset="20"/>
                </svg>
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                Thinking
              </>
            ) : (
              <>
                Ask Nova
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </>
            )}
          </button>
        </div>

        {error && <div className="error-box">⚠️ {error}</div>}

        {response && (
          <div className="response-area">
            <div className="response-meta">
              <div className="response-model-tag">NOVA MICRO</div>
              <span style={{ fontFamily: "Space Mono", fontSize: "9px", color: "#3d4f6b" }}>
                AI Generated Strategy
              </span>
              {streaming && <span className="cursor-blink" />}
            </div>
            <div>{formatResponse(response)}</div>
          </div>
        )}

        {history.length > 0 && (
          <div className="history-section">
            <div className="history-label">Previous Questions</div>
            {history.map((h, i) => (
              <div
                key={i}
                className="history-item"
                onClick={() => setResponse(h.response)}
                title="Click to view response"
              >
                <div className="history-q">↩ {h.question}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StrategyPanel;

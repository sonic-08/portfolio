export function VoiceRagExhibit() {
  const stages = [
    { idx: "01", name: "Speech input", desc: "Spoken question audio captured for transcription." },
    { idx: "02", name: "Transcription", desc: "Speech-to-text produces normalized query text." },
    {
      idx: "03",
      name: "Chunk & metadata retrieval",
      desc: "Vector lookup tests chunk size and metadata filters.",
    },
    { idx: "04", name: "Grounded answer", desc: "Model generates output from retrieved passages." },
  ];

  return (
    <div className="exhibit-panel">
      <div className="pipeline-steps">
        {stages.map((s) => (
          <div key={s.idx} className="pipeline-step">
            <span className="pipeline-step__idx">{s.idx}</span>
            <h3 className="pipeline-step__name">{s.name}</h3>
            <p className="pipeline-step__desc">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function VoiceCommandExhibit() {
  const bars = [18, 34, 52, 28, 70, 84, 58, 92, 64, 42, 24, 56, 78, 88, 48, 30, 62, 82, 54, 36, 20];

  return (
    <div className="exhibit-panel">
      <svg
        viewBox="0 0 840 120"
        width="840"
        height="120"
        role="img"
        aria-label="Illustrative acoustic waveform graphic"
        style={{
          width: "100%",
          height: "auto",
          backgroundColor: "var(--paper-bg-alt)",
          border: "1px solid var(--paper-rule)",
          padding: "12px",
        }}
      >
        <line x1="16" y1="60" x2="824" y2="60" stroke="#C5CBC0" strokeWidth="1" />
        {bars.map((h, i) => {
          const x = 32 + i * 38;
          const accent = h > 65 ? "#345A24" : "#47534A";
          return (
            <rect
              key={i}
              x={x}
              y={60 - h / 2}
              width="12"
              height={h}
              fill={accent}
              opacity={h > 65 ? 0.9 : 0.45}
            />
          );
        })}
      </svg>

      <div className="voice-stat-grid">
        <div className="voice-stat-box">
          <div className="voice-stat-val">80.25%</div>
          <div className="voice-stat-label">Accuracy · 81-sample held-out test set</div>
        </div>
        <div className="voice-stat-box">
          <div className="voice-stat-val">540</div>
          <div className="voice-stat-label">Locally collected recordings</div>
        </div>
        <div className="voice-stat-box">
          <div className="voice-stat-val">27</div>
          <div className="voice-stat-label">Distinct spoken commands</div>
        </div>
      </div>
    </div>
  );
}

export function DocuFindExhibit() {
  const steps = [
    { idx: "01 · Select folder", name: "Folder selection", desc: "Traverse local directory tree in C++." },
    { idx: "02 · Keyword entry", name: "SQLite lookup", desc: "Query embedded SQLite content index." },
    { idx: "03 · Results", name: "Matching files", desc: "Return matched local file paths." },
  ];

  return (
    <div className="exhibit-panel">
      <div className="pipeline-steps" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))" }}>
        {steps.map((s) => (
          <div key={s.idx} className="pipeline-step">
            <span className="pipeline-step__idx">{s.idx}</span>
            <h3 className="pipeline-step__name">{s.name}</h3>
            <p className="pipeline-step__desc">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

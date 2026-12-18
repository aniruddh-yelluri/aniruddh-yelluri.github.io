import { useState } from 'react';

export default function HeliosInteractive({ metricsTable, showTable = true }) {
  const modes = metricsTable.modes;
  const [activeId, setActiveId] = useState('helios-cuda');
  const [burstActive, setBurstActive] = useState(false);

  const active = modes.find((m) => m.id === activeId) || modes[2];

  const triggerBurst = () => {
    setBurstActive(false);
    window.requestAnimationFrame(() => setBurstActive(true));
    window.setTimeout(() => setBurstActive(false), 1400);
  };

  return (
    <div className="lab-card" data-helios-lab>
      <script
        type="application/json"
        data-helios-modes
        dangerouslySetInnerHTML={{ __html: JSON.stringify(modes) }}
      />

      <div className="lab-card__bar">
        <div className="trace-toggle" role="group" aria-label="Execution runtime">
          {modes.map((m) => (
            <button
              key={m.id}
              type="button"
              className="trace-toggle__btn"
              data-helios-mode={m.id}
              aria-pressed={m.id === activeId}
              onClick={() => setActiveId(m.id)}
            >
              {m.shortLabel}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="burst-btn"
          data-helios-burst
          onClick={triggerBurst}
        >
          Animate four requests
        </button>
      </div>

      <figure className={`codex-figure${burstActive ? ' is-bursting' : ''}`} data-helios-fig>
        <svg
          viewBox="0 0 560 186"
          width="560"
          height="186"
          role="img"
          aria-labelledby="helios-diag-title helios-diag-desc"
          className="diagram-svg"
        >
          <title id="helios-diag-title">How four requests reach the model</title>
          <desc id="helios-diag-desc">
            PyTorch handles each request separately. Helios groups up to eight images and waits up to 5 ms for the batch to fill.
          </desc>

          <g>
            <text x="16" y="22" className="svg-label">ARRIVALS</text>
            <rect x="16" y="34" width="102" height="24" rx="2" className="svg-box burst-req burst-req--1" />
            <text x="67" y="50" textAnchor="middle" className="svg-mono">req 1 (0.0 ms)</text>
            <rect x="16" y="64" width="102" height="24" rx="2" className="svg-box burst-req burst-req--2" />
            <text x="67" y="80" textAnchor="middle" className="svg-mono">req 2 (1.2 ms)</text>
            <rect x="16" y="94" width="102" height="24" rx="2" className="svg-box burst-req burst-req--3" />
            <text x="67" y="110" textAnchor="middle" className="svg-mono">req 3 (2.8 ms)</text>
            <rect x="16" y="124" width="102" height="24" rx="2" className="svg-box burst-req burst-req--4" />
            <text x="67" y="140" textAnchor="middle" className="svg-mono">req 4 (4.1 ms)</text>
          </g>

          <path d="M120 46H156M120 76H156M120 106H156M120 136H156" stroke="var(--walnut)" strokeWidth="1.2" />

          <g>
            <text x="164" y="22" className="svg-label">SCHEDULING</text>
            <rect
              x="164"
              y="34"
              width="162"
              height="114"
              rx="2"
              className={activeId === 'pytorch-cpu' ? 'svg-box-dashed' : 'svg-box-accent'}
              data-helios-queue-box
            />
            <text x="245" y="60" textAnchor="middle" className="svg-title">
              <tspan className="single-mode">One at a time</tspan><tspan className="batch-mode">Dynamic batching</tspan>
            </text>
            <text x="245" y="80" textAnchor="middle" className="svg-mono">
              <tspan className="single-mode">One image per call</tspan><tspan className="batch-mode">Wait up to 5 ms</tspan>
            </text>
            <text x="245" y="98" textAnchor="middle" className="svg-mono">
              <tspan className="single-mode">Four calls</tspan><tspan className="batch-mode">Up to eight images</tspan>
            </text>
            <line x1="180" y1="112" x2="310" y2="112" stroke="var(--crimson)" strokeOpacity="0.35" strokeDasharray="3 3" />
            <text x="245" y="130" textAnchor="middle" className="svg-note">
              <tspan className="single-mode">PyTorch</tspan><tspan className="batch-mode">One result per caller</tspan>
            </text>
          </g>

          <path d="M328 91H364" stroke="var(--crimson)" strokeWidth="1.6" />
          <polygon points="364,87 372,91 364,95" fill="var(--crimson)" />

          <g>
            <text x="378" y="22" className="svg-label">EXECUTION</text>
            <rect x="378" y="34" width="166" height="114" rx="2" className="svg-box burst-dispatch" />
            <text x="461" y="60" textAnchor="middle" className="svg-title">
              <tspan className="single-mode">PyTorch</tspan><tspan className="batch-mode">ONNX Runtime</tspan>
            </text>
            <text x="461" y="80" textAnchor="middle" className="svg-mono">
              <tspan className="single-mode">1 image per call</tspan><tspan className="batch-mode">4 images in one call</tspan>
            </text>
            <text x="461" y="99" textAnchor="middle" className="svg-note" data-helios-exec-sub>
              {active.shortLabel}
            </text>
            <text x="461" y="126" textLength="148" lengthAdjust="spacingAndGlyphs" textAnchor="middle" className="svg-mono-crimson" data-helios-exec-lat>
              {`Mean ${active.mean} · p95 ${active.p95}`}
            </text>
          </g>

          <text x="16" y="172" className="svg-caption">
            Example arrival times. Latency figures are measured separately with one image per call.
          </text>
        </svg>
        <div className="mobile-flow">
          <div className="mobile-flow__requests">
            {['0', '1.2', '2.8', '4.1'].map((time, i) => (
              <span key={time} className={`burst-req--${i + 1}`}>{time} ms</span>
            ))}
          </div>
          <p className="single-mode">Four images arrive in 4.1 ms. PyTorch processes each separately.</p>
          <p className="batch-mode">All four images arrive within 5 ms. Helios sends them to the model together.</p>
          <strong className="num burst-dispatch" data-helios-mobile>{`Mean ${active.mean} · p95 ${active.p95}`}</strong>
          <small>Measured with one image per call</small>
        </div>
      </figure>

      <div className="lab-readout" aria-live="polite" data-helios-readout>
        <strong>{active.shortLabel}:</strong> {active.note}
      </div>

      {showTable && (
        <div className="table-wrap">
          <table className="data-table">
            <caption>{metricsTable.caption}</caption>
            <thead>
              <tr>
                {metricsTable.columns.map((c) => (
                  <th key={c} scope="col">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {modes.map((m) => (
                <tr
                  key={m.id}
                  data-helios-row={m.id}
                  className={m.id === activeId ? 'is-selected-row' : undefined}
                >
                  <td>{m.runtime}</td>
                  <td className="num">{m.mean}</td>
                  <td className="num">{m.p95}</td>
                  <td className="num">{m.throughput}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

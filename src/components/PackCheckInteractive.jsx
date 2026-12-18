import { useState } from 'react';

export default function PackCheckInteractive() {
  const [maskMode, setMaskMode] = useState('clean');
  const isFaulty = maskMode === 'faulty';

  return (
    <div className="packcheck-lab" data-packcheck-lab>
      <div className="packcheck-lab__bar">
        <div className="trace-toggle" role="group" aria-label="Attention mask condition">
          <button
            type="button"
            className="trace-toggle__btn"
            data-packcheck-mode="clean"
            aria-pressed={!isFaulty}
            onClick={() => setMaskMode('clean')}
          >
            Clean causal mask
          </button>
          <button
            type="button"
            className="trace-toggle__btn"
            data-packcheck-mode="faulty"
            aria-pressed={isFaulty}
            onClick={() => setMaskMode('faulty')}
          >
            Faulty mask (leakage)
          </button>
        </div>
      </div>

      <figure className="packcheck-diagram">
        <svg
          viewBox="0 0 360 124"
          width="360"
          height="124"
          role="img"
          aria-labelledby="packcheck-diag-title packcheck-diag-desc"
          className="diagram-svg"
        >
          <title id="packcheck-diag-title">Proposed sequence-packing isolation test</title>
          <desc id="packcheck-diag-desc">
            Compares token predictions on example B when packed after A versus modified A prime, and against an isolated B run under clean versus faulty masks.
          </desc>

          <text x="8" y="14" className="svg-label">PROPOSED EXPERIMENT</text>

          <text x="8" y="41" className="svg-mono">Run 1</text>
          <rect x="64" y="25" width="90" height="24" rx="2" className="svg-box" />
          <text x="109" y="41" textAnchor="middle" className="svg-mono">Example A</text>
          <rect x="164" y="25" width="90" height="24" rx="2" className="svg-box-accent" />
          <text x="209" y="41" textAnchor="middle" className="svg-mono-crimson">Example B</text>

          <text x="8" y="75" className="svg-mono">Run 2</text>
          <rect x="64" y="59" width="90" height="24" rx="2" className="svg-box-dashed" />
          <text x="109" y="75" textAnchor="middle" className="svg-mono">Example A′</text>
          <rect x="164" y="59" width="90" height="24" rx="2" className="svg-box-accent" />
          <text x="209" y="75" textAnchor="middle" className="svg-mono-crimson">Example B</text>

          {/* Ridge barrier vs leakage arc */}
          <line
            data-packcheck-barrier
            x1="159"
            y1="23"
            x2="159"
            y2="86"
            stroke="var(--ink)"
            strokeWidth="1.6"
            opacity={isFaulty ? 0.25 : 0.85}
          />
          <path
            data-packcheck-leak
            d="M142 66C155 52 164 52 177 66"
            fill="none"
            stroke="var(--crimson)"
            strokeWidth="1.8"
            strokeDasharray="3 2"
            opacity={isFaulty ? 1 : 0}
          />

          <text x="8" y="109" className="svg-mono">Control</text>
          <rect x="164" y="93" width="90" height="24" rx="2" className="svg-box" />
          <text x="209" y="109" textAnchor="middle" className="svg-mono">Isolated B</text>

          <path d="M262 37H274V105H262" fill="none" stroke="var(--crimson)" strokeWidth="1.2" />
          <text x="281" y="66" className="svg-note">Compare B</text>
          <text x="281" y="80" className="svg-note">logits across runs</text>
        </svg>
      </figure>

      <p className="packcheck-lab__note" aria-live="polite" data-packcheck-readout>
        {isFaulty
          ? 'Target defect: cross-example attention leaks from A′ into B, shifting B’s logits (planned test - no run data yet).'
          : 'Clean control: document boundary blocks attention across examples; B’s logits stay identical across [A][B], [A′][B], and isolated [B].'}
      </p>
    </div>
  );
}

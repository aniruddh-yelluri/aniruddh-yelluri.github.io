import { useState } from 'react';

function formatSearchResult(point) {
  const rate = (recall, qps) => `${(recall * 100).toFixed(2)}% recall at ${qps.toLocaleString('en-US')} queries/s`;
  const result = `Searching ${point.nprobe} clusters, VectorForge reached ${rate(point.vfRecall, point.vfQps)}.`;
  return point.faissQps == null ? result : `${result} FAISS reached ${rate(point.faissRecall, point.faissQps)}.`;
}

export default function VectorForgeInteractive({ siftData, showTable = true }) {
  const points = siftData.points;
  const [selectedProbe, setSelectedProbe] = useState(32);
  const active = points.find((p) => p.nprobe === selectedProbe) || points[2];

  const w = 540;
  const h = 236;
  const padL = 62;
  const padR = 24;
  const padT = 24;
  const padB = 46;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const minR = 0.75;
  const maxR = 1.01;
  const maxQ = 210000;

  const xOf = (recall) => padL + ((recall - minR) / (maxR - minR)) * plotW;
  const yOf = (qps) => padT + plotH - (qps / maxQ) * plotH;

  const vfPath = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'}${xOf(p.vfRecall).toFixed(1)} ${yOf(p.vfQps).toFixed(1)}`)
    .join(' ');
  const faissPts = points.filter((p) => p.faissRecall !== null);
  const faissPath = faissPts
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'}${xOf(p.faissRecall).toFixed(1)} ${yOf(p.faissQps).toFixed(1)}`)
    .join(' ');

  const yTicks = [0, 50000, 100000, 150000, 200000];
  const xTicks = [0.75, 0.8, 0.85, 0.9, 0.95, 1.0];

  const coords = points.map((p) => ({
    ...p,
    summary: formatSearchResult(p),
    cx: Number(xOf(p.vfRecall).toFixed(1)),
    cy: Number(yOf(p.vfQps).toFixed(1)),
  }));
  const activeCoord = coords.find((c) => c.nprobe === active.nprobe) || coords[2];

  return (
    <div className="lab-card" data-vf-lab>
      <script
        type="application/json"
        data-vf-points
        dangerouslySetInnerHTML={{ __html: JSON.stringify(coords) }}
      />

      <div className="lab-card__bar">
        <span className="lab-card__prompt">Clusters to search out of 1,024</span>
        <div className="trace-toggle" role="group" aria-label="Choose the number of clusters to search">
          {points.map((p) => (
            <button
              key={p.nprobe}
              type="button"
              className="trace-toggle__btn num"
              data-vf-probe={p.nprobe}
              aria-pressed={p.nprobe === selectedProbe}
              onClick={() => setSelectedProbe(p.nprobe)}
            >
              {p.nprobe}
            </button>
          ))}
        </div>
      </div>

      <figure className="codex-figure">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          width={w}
          height={h}
          role="img"
          aria-labelledby="vf-plot-title vf-plot-desc"
          className="diagram-svg"
        >
          <title id="vf-plot-title">SIFT-128 Recall@10 versus Search QPS</title>
          <desc id="vf-plot-desc">
            Interactive SIFT-128 Recall@10 versus queries per second across nprobe 8 to 128 for VectorForge IVF and FAISS IndexIVFFlat.
          </desc>

          {yTicks.map((q) => (
            <g key={q}>
              <line
                x1={padL}
                y1={yOf(q)}
                x2={w - padR}
                y2={yOf(q)}
                stroke="var(--mist)"
                strokeOpacity="0.65"
                strokeDasharray={q === 0 ? undefined : '2 3'}
              />
              <text x={padL - 8} y={yOf(q) + 4} textAnchor="end" className="svg-mono">
                {q === 0 ? '0' : `${q / 1000}k`}
              </text>
            </g>
          ))}

          {xTicks.map((r) => (
            <g key={r}>
              <line x1={xOf(r)} y1={padT + plotH} x2={xOf(r)} y2={padT + plotH + 4} stroke="var(--walnut)" />
              <text x={xOf(r)} y={padT + plotH + 17} textAnchor="middle" className="svg-mono">
                {r.toFixed(2)}
              </text>
            </g>
          ))}

          <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="var(--ink)" strokeWidth="1.2" />
          <line x1={padL} y1={padT + plotH} x2={w - padR} y2={padT + plotH} stroke="var(--ink)" strokeWidth="1.2" />

          <text x={padL + plotW / 2} y={h - 6} textAnchor="middle" className="svg-label">
            RECALL@10 (HIGHER IS BETTER →)
          </text>
          <text
            x={14}
            y={padT + plotH / 2}
            textAnchor="middle"
            transform={`rotate(-90 14 ${padT + plotH / 2})`}
            className="svg-label"
          >
            QUERIES / SECOND
          </text>

          {/* Active crosshair */}
          <line
            data-vf-cross-x
            x1={activeCoord.cx}
            y1={padT}
            x2={activeCoord.cx}
            y2={padT + plotH}
            stroke="var(--crimson)"
            strokeOpacity="0.35"
            strokeDasharray="3 3"
          />
          <line
            data-vf-cross-y
            x1={padL}
            y1={activeCoord.cy}
            x2={w - padR}
            y2={activeCoord.cy}
            stroke="var(--crimson)"
            strokeOpacity="0.35"
            strokeDasharray="3 3"
          />

          {/* FAISS baseline */}
          <path d={faissPath} fill="none" stroke="var(--walnut)" strokeWidth="1.6" strokeDasharray="4 3" />
          {faissPts.map((p) => (
            <rect
              key={`f-${p.nprobe}`}
              x={xOf(p.faissRecall) - 3.5}
              y={yOf(p.faissQps) - 3.5}
              width="7"
              height="7"
              fill="var(--paper)"
              stroke="var(--walnut)"
              strokeWidth="1.5"
            />
          ))}

          {/* VectorForge IVF */}
          <path d={vfPath} fill="none" stroke="var(--crimson)" strokeWidth="2.1" />
          {coords.map((c) => {
            const isSel = c.nprobe === active.nprobe;
            return (
              <g key={`v-${c.nprobe}`}>
                <circle
                  cx={c.cx}
                  cy={c.cy}
                  r={isSel ? 5.5 : 4}
                  fill="var(--crimson)"
                  stroke="var(--paper)"
                  strokeWidth="1.4"
                />
                <text
                  x={c.cx + (c.nprobe === 128 ? -8 : 8)}
                  y={c.cy + (c.nprobe === 128 ? 10 : -7)}
                  textAnchor={c.nprobe === 128 ? 'end' : 'start'}
                  className="svg-mono-sm"
                >
                  p={c.nprobe}
                </text>
              </g>
            );
          })}

          {coords.map(point => (
            <circle
              key={point.nprobe}
              data-vf-hit={point.nprobe}
              cx={point.cx}
              cy={point.cy}
              r="11"
              fill="transparent"
              onClick={() => setSelectedProbe(point.nprobe)}
            />
          ))}
          <circle
            pointerEvents="none"
            data-vf-halo
            cx={activeCoord.cx}
            cy={activeCoord.cy}
            r="10"
            fill="none"
            stroke="var(--crimson)"
            strokeWidth="1.4"
          />

          <g transform={`translate(${padL + 12}, ${padT + plotH - 40})`}>
            <circle cx="6" cy="6" r="4" fill="var(--crimson)" />
            <text x="16" y="10" className="svg-note">VectorForge IVF</text>
            <rect x="2.5" y="20" width="7" height="7" fill="var(--paper)" stroke="var(--walnut)" strokeWidth="1.5" />
            <text x="16" y="27" className="svg-note">FAISS IndexIVFFlat</text>
          </g>
        </svg>
        <div className="search-bars" aria-hidden="true">
          <span>Clusters</span><span>Recall@10</span><span>Queries/s</span>
          {points.map(point => (
            <div key={point.nprobe} data-search-row={point.nprobe} className={point.nprobe === selectedProbe ? 'is-current' : ''}>
              <span>{point.nprobe}</span>
              <span style={{ '--bar': point.vfRecall }}>{(point.vfRecall * 100).toFixed(2)}%</span>
              <span style={{ '--bar': point.vfQps / maxQ }}>{point.vfQps.toLocaleString('en-US')}</span>
            </div>
          ))}
        </div>
      </figure>

      <div className="lab-readout" aria-live="polite" data-vf-readout>
        {activeCoord.summary}
      </div>

      {showTable && (
        <div className="table-wrap">
          <table className="data-table">
            <caption>{siftData.caption}</caption>
            <thead>
              <tr>
                <th scope="col">nprobe</th>
                <th scope="col">VF Recall@10</th>
                <th scope="col">VF QPS</th>
                <th scope="col">FAISS Recall</th>
                <th scope="col">FAISS QPS</th>
              </tr>
            </thead>
            <tbody>
              {points.map((pt) => (
                <tr
                  key={pt.nprobe}
                  data-vf-row={pt.nprobe}
                  className={pt.nprobe === selectedProbe ? 'is-selected-row' : undefined}
                >
                  <td className="num">{pt.nprobe}</td>
                  <td className="num">{pt.vfRecall.toFixed(4)}</td>
                  <td className="num">{pt.vfQps.toLocaleString('en-US')}</td>
                  <td className="num">{pt.faissRecall !== null ? pt.faissRecall.toFixed(4) : '-'}</td>
                  <td className="num">{pt.faissQps !== null ? pt.faissQps.toLocaleString('en-US') : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

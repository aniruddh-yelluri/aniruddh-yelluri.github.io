import { useState } from 'react';
import { withBase } from './SiteChrome';

export default function TennisInteractive({ assets, baseUrl }) {
  const [activeAsset, setActiveAsset] = useState(assets[0].id);
  const current = assets.find((a) => a.id === activeAsset) || assets[0];

  const resolved = assets.map((a) => ({
    ...a,
    resolvedSrc: withBase(baseUrl, a.src),
  }));

  return (
    <div className="lab-card" data-tennis-lab>
      <script
        type="application/json"
        data-tennis-assets
        dangerouslySetInnerHTML={{ __html: JSON.stringify(resolved) }}
      />

      <div className="lab-card__bar">
        <div className="trace-toggle" role="group" aria-label="Tennis analysis view">
          {assets.map((a) => (
            <button
              key={a.id}
              type="button"
              className="trace-toggle__btn"
              data-tennis-btn={a.id}
              aria-pressed={a.id === activeAsset}
              onClick={() => setActiveAsset(a.id)}
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>

      <figure className="tennis-frame">
        <img
          data-tennis-img
          src={withBase(baseUrl, current.src)}
          width={current.width}
          height={current.height}
          alt={current.alt}
          loading="lazy"
          decoding="async"
        />
        <figcaption data-tennis-cap>{current.caption}</figcaption>
      </figure>
    </div>
  );
}

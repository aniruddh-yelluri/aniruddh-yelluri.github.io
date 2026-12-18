import { useState } from 'react';
import { HACKATHON_STRIP, ROBOTICS_AND_OSS } from '../data/portfolioData';
import { SocialIcon, withBase } from './SiteChrome';

export default function RoboticsOssSection({ baseUrl }) {
  const [activeId, setActiveId] = useState(ROBOTICS_AND_OSS[0].id);

  return (
    <div className="robotics-wrap">
      <div className="timeline-shell" data-timeline-shell data-reveal>
        <div className="timeline-rail timeline-rail--4" role="tablist" aria-label="Robotics and open source">
          {ROBOTICS_AND_OSS.map((item, idx) => {
            const isSelected = item.id === activeId;
            return (
              <button
                key={item.id}
                id={`tl-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`tl-panel-${item.id}`}
                tabIndex={isSelected ? 0 : -1}
                data-tl-tab={item.id}
                className={`timeline-tab${isSelected ? ' is-active' : ''}`}
                onClick={() => setActiveId(item.id)}
              >
                <span className="timeline-tab__year num">0{idx + 1}</span>
                <span className="timeline-tab__name">{item.name}</span>
              </button>
            );
          })}
        </div>

        {ROBOTICS_AND_OSS.map((item) => {
          const isSelected = item.id === activeId;
          return (
            <article
              key={item.id}
              id={`tl-panel-${item.id}`}
              role="tabpanel"
              aria-labelledby={`tl-tab-${item.id}`}
              data-tl-panel={item.id}
              hidden={!isSelected}
              className="timeline-panel timeline-panel--wide"
            >
              <div className="timeline-panel__copy">
                <p className="timeline-panel__tag num">{item.tag}</p>
                <h3 className="timeline-panel__title">{item.name}</h3>
                <p className="timeline-panel__summary">{item.summary}</p>
                <div className="robotics-links">
                  {item.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-action"
                    >
                      {l.href.startsWith('https://github.com/') && <SocialIcon name="GitHub" />} {l.label} ↗
                    </a>
                  ))}
                </div>
              </div>

              {item.image && (
                <figure className="timeline-panel__media timeline-panel__media--lg">
                  <img
                    src={withBase(baseUrl, item.image.src)}
                    width={item.image.width}
                    height={item.image.height}
                    alt={item.image.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>{item.image.caption}</figcaption>
                </figure>
              )}
            </article>
          );
        })}
      </div>

      <div className="hackathon-strip" data-reveal>
        <span className="hackathon-strip__label num">2026 hackathons</span>
        <ul className="hackathon-strip__list">
          {HACKATHON_STRIP.map((h) => (
            <li key={h.name}>
              <a href={h.href} target="_blank" rel="noreferrer">
                <strong>{h.name}</strong> · {h.place} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

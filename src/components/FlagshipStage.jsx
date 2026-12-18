import { useState } from 'react';
import { SELECTED_WORK } from '../data/portfolioData';
import { ProjectMotif } from './CodexArt';
import HeliosInteractive from './HeliosInteractive';
import { SocialIcon, withBase } from './SiteChrome';
import TennisInteractive from './TennisInteractive';
import TraceFaultExperiment from './TraceFaultExperiment';
import VectorForgeInteractive from './VectorForgeInteractive';

export default function FlagshipStage({ baseUrl }) {
  const [activeId, setActiveId] = useState(SELECTED_WORK[0].id);

  return (
    <div className="stage-shell" data-stage-shell data-reveal>
      <div className="stage-tabs stage-tabs--4" role="tablist" aria-label="Featured systems">
        {SELECTED_WORK.map((proj) => {
          const isSelected = proj.id === activeId;
          return (
            <button
              key={proj.id}
              id={`stage-tab-${proj.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`stage-panel-${proj.id}`}
              tabIndex={isSelected ? 0 : -1}
              data-stage-tab={proj.id}
              className={`stage-tab${isSelected ? ' is-active' : ''}`}
              onClick={() => setActiveId(proj.id)}
            >
              <span className="stage-tab__num num">{proj.num}</span>
              <span className="stage-tab__name">{proj.name}</span>
              <span className="stage-tab__domain">{proj.domain}</span>
            </button>
          );
        })}
      </div>

      {SELECTED_WORK.map((project) => {
        const isSelected = project.id === activeId;
        return (
          <article
            key={project.id}
            id={`stage-panel-${project.id}`}
            role="tabpanel"
            aria-labelledby={`stage-tab-${project.id}`}
            data-stage-panel={project.id}
            hidden={!isSelected}
            className="stage-panel"
          >
            <div className="stage-panel__copy">
              <div className="stage-panel__meta">
                <ProjectMotif type={project.motif} />
                <span className="stage-panel__index num">{project.num} / 04</span>
                <span className="work-row__domain">{project.domain}</span>
              </div>

              <h3 className="poster-title">{project.name}</h3>
              <p className="work-row__summary">{project.summary}</p>

              {project.kpis && (
                <dl className="kpi-grid">
                  {project.kpis.map((k) => (
                    <div key={k.label} className="kpi-cell">
                      <dt className="num">{k.label}</dt>
                      <dd className="num">{k.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <ul className="stack-pills" aria-label={`${project.name} technologies`}>
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>

              <ul className="work-row__links" aria-label={`${project.name} links`}>
                {project.links.map((l) => (
                  <li key={l.href}>
                    {l.external ? (
                      <a href={l.href} target="_blank" rel="noreferrer" className="text-action">
                        {l.href.startsWith('https://github.com/') && <SocialIcon name="GitHub" />} {l.label} ↗
                      </a>
                    ) : (
                      <a href={withBase(baseUrl, l.href)} className="btn-primary btn-sm">
                        {l.label} →
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="stage-panel__lab">
              {project.id === 'tracefault' && <TraceFaultExperiment />}
              {project.id === 'helios' && (
                <HeliosInteractive metricsTable={project.metricsTable} />
              )}
              {project.id === 'vectorforge' && (
                <VectorForgeInteractive siftData={project.siftData} />
              )}
              {project.id === 'tennis' && (
                <TennisInteractive assets={project.tennisAssets} baseUrl={baseUrl} />
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}

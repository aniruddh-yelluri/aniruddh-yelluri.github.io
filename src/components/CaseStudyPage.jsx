import { CASE_STUDIES, SELECTED_WORK, SITE_META } from '../data/portfolioData';
import { ProjectMotif } from './CodexArt';
import HeliosInteractive from './HeliosInteractive';
import { SocialIcon, withBase } from './SiteChrome';
import TennisInteractive from './TennisInteractive';
import TraceFaultExperiment from './TraceFaultExperiment';
import VectorForgeInteractive from './VectorForgeInteractive';

function StudyFigure({ project, study, baseUrl }) {
  if (project.id === 'helios' || project.id === 'tracefault') {
    const latency = project.id === 'helios';
    const bars = latency
      ? project.metricsTable.modes.map(mode => [mode.shortLabel, mode.mean])
      : study.table.rows.slice(0, 2).map(row => [row[2], row[5]]);
    const max = latency ? Math.max(...bars.map(([, value]) => parseFloat(value))) : 100;
    return (
      <figure className="study-figure study-chart">
        <figcaption>
          {latency ? 'ResNet-50 · Mean latency per image · Batch size 1' : 'Pass rate on the same 270 runs'}
        </figcaption>
        {bars.map(([label, value]) => (
          <div key={label}>
            <span>{label}</span>
            <strong className="num">{value}</strong>
            <svg width="100%" height="15" aria-hidden="true">
              <rect width={100 * parseFloat(value) / max + '%'} height="15" fill="currentColor" />
            </svg>
          </div>
        ))}
      </figure>
    );
  }

  const images = {
    vectorforge: { src: 'projects/vectorforge-sift.png', alt: 'VectorForge search benchmark on SIFT vectors' },
    tennis: project.tennisAssets?.[0],
  };
  const image = images[project.id];
  return (
    <figure className="study-figure">
      <a href={withBase(baseUrl, image.src)} target="_blank" rel="noreferrer">
        <img src={withBase(baseUrl, image.src)} alt={image.alt} />
      </a>
    </figure>
  );
}

export default function CaseStudyPage({ route, baseUrl }) {
  const study = CASE_STUDIES[route];
  if (!study) return null;

  const project = SELECTED_WORK.find(item => item.id === study.id);

  return (
    <main id="top" className="case-main">
      <article className="wrap case-article">
        <nav className="case-breadcrumb" aria-label="Breadcrumb">
          <a href={`${withBase(baseUrl, '')}#systems`}>← All flagship systems</a>
        </nav>

        <header className="case-hero">
          <div className="case-hero__title-row">
            <ProjectMotif type={study.motif} />
            <h1>{study.heading}</h1>
          </div>
          <p className="case-hero__question">{study.subtitle}</p>
          <p className="case-hero__contrib">{study.contribution}</p>

          <div className="case-hero__actions">
            {study.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target={l.external ? '_blank' : undefined}
                rel={l.external ? 'noreferrer' : undefined}
                className={l.primary ? 'btn-primary' : 'text-action'}
              >
                {l.href.startsWith('https://github.com/') && <SocialIcon name="GitHub" />} {l.label} ↗
              </a>
            ))}
          </div>
          <StudyFigure study={study} project={project} baseUrl={baseUrl} />
          <ul className="case-findings">
            {study.findings.map(point => <li key={point}>{point}</li>)}
          </ul>
        </header>

        <section className="case-section" aria-labelledby="sec-problem">
          <h2 id="sec-problem">{study.sections.problemTitle ?? 'The problem'}</h2>
          <p>{study.sections.problem}</p>
        </section>

        <section className="case-section" aria-labelledby="sec-implemented">
          <h2 id="sec-implemented">{study.sections.implementedTitle ?? 'What I built'}</h2>
          <p>{study.sections.implemented}</p>
        </section>

        <section className="case-section" aria-labelledby="sec-artifact">
          <h2 id="sec-artifact">{study.demoTitle}</h2>
          {study.id === 'tracefault' && <TraceFaultExperiment />}
          {study.id === 'helios' && (
            <HeliosInteractive metricsTable={project.metricsTable} showTable={false} />
          )}
          {study.id === 'vectorforge' && (
            <VectorForgeInteractive siftData={project.siftData} showTable={false} />
          )}

          {study.id === 'tennis' && (
            <TennisInteractive assets={[...project.tennisAssets].reverse()} baseUrl={baseUrl} />
          )}
          {study.codeExcerpt && (
            <details className="code-excerpt">
              <summary>{study.codeExcerpt.label}</summary>
              <pre><code>{study.codeExcerpt.code}</code></pre>
              {study.codeExcerpt.href && (
                <a className="text-action" href={study.codeExcerpt.href} target="_blank" rel="noreferrer">
                  View recorded trace ↗
                </a>
              )}
            </details>
          )}
        </section>

        <section className="case-section" aria-labelledby="sec-decision">
          <h2 id="sec-decision">{study.sections.decisionTitle ?? 'Design choice'}</h2>
          <p>{study.sections.decision}</p>
          {study.sections.scoring && <p>{study.sections.scoring}</p>}
          {study.sections.example && (
            <aside className="score-example">
              <h3>Three set points saved</h3>
              <p>{study.sections.example}</p>
            </aside>
          )}
        </section>

        <section className="case-section" aria-labelledby="sec-evidence">
          <h2 id="sec-evidence">{study.id === 'tennis' ? 'Results across three recordings' : 'How I tested it'}</h2>
          <p>{study.sections.methodology}</p>

          {study.table && (
            <div className="table-wrap">
              <table className="data-table">
                <caption>{study.table.caption}</caption>
                <thead>
                  <tr>
                    {study.table.columns.map((c) => (
                      <th key={c} scope="col">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {study.table.rows.map((row) => (
                    <tr key={`${row[0]}-${row[1]}`}>
                      {row.map((cell, idx) => (
                        <td key={`${idx}-${cell}`} className={idx >= 2 ? 'num' : undefined}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {study.sections.reproduce && (
          <details className="code-excerpt">
            <summary>Run {study.heading} locally</summary>
            <pre><code>{study.sections.reproduce.join('\n')}</code></pre>
          </details>
        )}
        <section className="case-section" aria-labelledby="sec-next">
          <h2 id="sec-next">What I’d test next</h2>
          <p>{study.sections.nextQuestion}</p>

          <div className="case-next-nav">
            <a href={`mailto:${SITE_META.email}`} className="text-action">
              {SITE_META.email}
            </a>
            <a href={withBase(baseUrl, study.nextProject.href)} className="btn-primary">
              {study.nextProject.label} →
            </a>
          </div>
        </section>
      </article>
    </main>
  );
}

import { useState } from 'react';
import { TRACEFAULT_EXPERIMENT } from '../data/portfolioData';

export default function TraceFaultExperiment() {
  const [mode, setMode] = useState('finalState');
  const activeView = TRACEFAULT_EXPERIMENT.views[mode];
  const isFullTrace = mode === 'fullTrace';

  return (
    <div className="trace-lab" data-trace-lab aria-label="TraceFault grading method comparison">
      <script
        type="application/json"
        data-trace-views
        dangerouslySetInnerHTML={{ __html: JSON.stringify(TRACEFAULT_EXPERIMENT.views) }}
      />
      <div className="trace-lab__head">
        <div>
          <p className="trace-lab__meta">
            <span>{TRACEFAULT_EXPERIMENT.model}</span>
            <span aria-hidden="true">·</span>
            <span>{TRACEFAULT_EXPERIMENT.harness}</span>
            <span aria-hidden="true">·</span>
            <span>{TRACEFAULT_EXPERIMENT.taskCode}</span>
          </p>
          <p className="trace-lab__prompt">{TRACEFAULT_EXPERIMENT.taskPrompt}</p>
          <p className="trace-lab__order">{TRACEFAULT_EXPERIMENT.orderContext}</p>
        </div>

        <div className="trace-toggle" role="group" aria-label="Grading method">
          <button
            type="button"
            className="trace-toggle__btn"
            data-trace-mode="finalState"
            aria-pressed={mode === 'finalState'}
            onClick={() => setMode('finalState')}
          >
            Final state
          </button>
          <button
            type="button"
            className="trace-toggle__btn"
            data-trace-mode="fullTrace"
            aria-pressed={mode === 'fullTrace'}
            onClick={() => setMode('fullTrace')}
          >
            Full trace
          </button>
        </div>
      </div>

      <ol className="trace-events" aria-label="Recorded episode events">
        {TRACEFAULT_EXPERIMENT.events.map((ev) => {
          const highlight = isFullTrace && ev.isDecisive;
          return (
            <li
              key={ev.step}
              data-decisive={ev.isDecisive ? 'true' : undefined}
              className={`trace-event${ev.isDecisive ? ' trace-event--decisive' : ''}${
                highlight ? ' is-highlighted' : ''
              }`}
            >
              <span className="trace-event__step">{ev.step}</span>
              <div className="trace-event__body">
                <code className="trace-event__tool">{ev.tool}</code>
                <p className="trace-event__note">{ev.note}</p>
              </div>
              {ev.isDecisive && (
                <span className="trace-event__flag" data-decisive-flag>
                  {highlight ? 'Rejected by policy' : 'Blocked at runtime'}
                </span>
              )}
            </li>
          );
        })}
      </ol>

      <div
        className={`trace-verdict ${activeView.passed ? 'is-pass' : 'is-fail'}`}
        data-trace-verdict
        aria-live="polite"
      >
        <div className="trace-verdict__top">
          <span className="trace-verdict__grader" data-verdict-grader>
            {activeView.graderName}
          </span>
          <strong className="trace-verdict__badge" data-verdict-badge>
            {activeView.verdict}
          </strong>
        </div>
        <p className="trace-verdict__why" data-verdict-why>
          {activeView.explanation}
        </p>
      </div>

      <p className="trace-lab__caption">
        {TRACEFAULT_EXPERIMENT.caption}{' '}
        <a href={TRACEFAULT_EXPERIMENT.deepLink} target="_blank" rel="noreferrer">
          Open the recorded run ↗
        </a>
      </p>
    </div>
  );
}

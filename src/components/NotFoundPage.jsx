import { withBase } from './SiteChrome';

export default function NotFoundPage({ baseUrl }) {
  return (
    <main id="top" className="wrap not-found">
      <p className="chapter-num">404</p>
      <h1>Page not found</h1>
      <p className="not-found__copy">
        This trail ends in mist. Return to the main journal or jump straight to a technical case study.
      </p>
      <ul className="not-found__links">
        <li>
          <a href={withBase(baseUrl, '')} className="btn-primary">
            Home
          </a>
        </li>
        <li>
          <a href={withBase(baseUrl, 'work/tracefault/')} className="text-action">
            TraceFault case study
          </a>
        </li>
        <li>
          <a href={withBase(baseUrl, 'work/helios/')} className="text-action">
            Helios case study
          </a>
        </li>
        <li>
          <a href={withBase(baseUrl, 'work/vectorforge/')} className="text-action">
            VectorForge case study
          </a>
        </li>
      </ul>
    </main>
  );
}

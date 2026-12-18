import { ARSENAL } from '../data/portfolioData';

export default function TechnicalArsenal() {
  return (
    <dl className="arsenal-grid" data-reveal>
      {ARSENAL.map((row, idx) => (
        <div
          key={row.group}
          className="arsenal-row"
          style={{ '--stagger': `${idx * 65}ms` }}
        >
          <dt className="arsenal-row__label num">{row.group}</dt>
          <dd className="arsenal-row__items">
            {row.items.map(item => <span key={item}>{item}</span>)}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function TrailChapterMark() {
  return (
    <svg
      width="34"
      height="12"
      viewBox="0 0 34 12"
      fill="none"
      aria-hidden="true"
      className="trail-mark"
    >
      <path
        d="M1.5 8.5C7.2 4.2 12.8 9.4 18.6 5.6C23.5 2.4 28.1 5.8 32.5 3.4"
        stroke="var(--crimson)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ProjectMotif({ type }) {
  if (type === 'mirror') {
    return (
      <svg width="24" height="24" viewBox="0 0 26 26" fill="none" aria-hidden="true" className="motif">
        <rect x="4" y="3" width="18" height="20" rx="1.5" stroke="var(--ink)" strokeWidth="1.4" />
        <path d="M9 3.5L13.5 11.5L10.5 14.5L16.5 22.5" stroke="var(--crimson)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === 'sunrise') {
    return (
      <svg width="24" height="24" viewBox="0 0 26 26" fill="none" aria-hidden="true" className="motif">
        <path d="M7 16.5A6 6 0 0 1 19 16.5" fill="var(--crimson)" fillOpacity="0.88" />
        <path d="M2.5 17C8 16.2 18 16.8 23.5 16.4" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M13 4.5V7.2M6.8 7.5L8.6 9.3M19.2 7.5L17.4 9.3" stroke="var(--crimson)" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'forge') {
    return (
      <svg width="24" height="24" viewBox="0 0 26 26" fill="none" aria-hidden="true" className="motif">
        <path d="M3.5 13.5H21.5L18.5 17H9.5L7 21.5H19.5" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="11" cy="8.5" r="1.3" fill="var(--crimson)" />
        <circle cx="15.5" cy="6" r="1.1" fill="var(--ink)" />
      </svg>
    );
  }
  if (type === 'court') {
    return (
      <svg width="24" height="24" viewBox="0 0 26 26" fill="none" aria-hidden="true" className="motif">
        <rect x="3.5" y="5" width="19" height="16" stroke="var(--ink)" strokeWidth="1.4" />
        <line x1="13" y1="5" x2="13" y2="21" stroke="var(--crimson)" strokeWidth="1.4" />
        <circle cx="18" cy="10" r="2" fill="var(--crimson)" />
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 26 26" fill="none" aria-hidden="true" className="motif">
      <path d="M4 18.5L13 8.5L22 18.5" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 12C6.5 10.5 9 7.5 11.5 5.5" stroke="var(--crimson)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M23 12C19.5 10.5 17 7.5 14.5 5.5" stroke="var(--walnut)" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

const LEAF_PARTICLES = [
  { id: 1, left: '4%', dur: '15s', delay: '-2s', size: 22, tone: '#4B3423' },
  { id: 2, left: '12%', dur: '20s', delay: '-9s', size: 19, tone: '#6E4E37' },
  { id: 3, left: '22%', dur: '17s', delay: '-5s', size: 24, tone: '#382416' },
  { id: 4, left: '34%', dur: '23s', delay: '-14s', size: 18, tone: '#5B4331' },
  { id: 5, left: '45%', dur: '18s', delay: '-7s', size: 25, tone: '#4B3423' },
  { id: 6, left: '56%', dur: '21s', delay: '-11s', size: 20, tone: '#7A5A43' },
  { id: 7, left: '66%', dur: '16s', delay: '-4s', size: 23, tone: '#382416' },
  { id: 8, left: '75%', dur: '22s', delay: '-16s', size: 19, tone: '#6E4E37' },
  { id: 9, left: '84%', dur: '19s', delay: '-10s', size: 24, tone: '#4B3423' },
  { id: 10, left: '92%', dur: '17s', delay: '-1s', size: 21, tone: '#5B4331' },
  { id: 11, left: '28%', dur: '24s', delay: '-18s', size: 20, tone: '#7A5A43' },
  { id: 12, left: '62%', dur: '20s', delay: '-13s', size: 22, tone: '#382416' },
];

export function BrownLeaves() {
  return (
    <div className="leaf-field" aria-hidden="true">
      {['left', 'right'].map(side => (
        <div className={'leaf-bank leaf-bank--' + side} key={side}>
        {LEAF_PARTICLES.map((leaf) => (
        <span
          key={leaf.id}
          className={`brown-leaf brown-leaf--${leaf.id}`}
          style={{
            left: leaf.left,
            animationDuration: leaf.dur,
            animationDelay: side === 'left' ? leaf.delay : (parseInt(leaf.delay) - 7) + 's',
          }}
        >
          <svg
            width={leaf.size}
            height={Math.round(leaf.size * 0.62)}
            viewBox="0 0 18 11"
            fill="none"
          >
            <path
              d="M1 5.8C5.2 1.1 12.1 0.8 17 4.8C12.4 9.7 5.5 9.6 1 5.8Z"
              fill={leaf.tone}
              fillOpacity="0.82"
            />
            <path
              d="M2.2 5.7C6.8 5.4 11.4 5.1 15.6 4.8"
              stroke="#201408"
              strokeOpacity="0.45"
              strokeWidth="0.7"
            />
          </svg>
        </span>
        ))}
        </div>
      ))}
    </div>
  );
}

export function NameSketch() {
  return (
    <svg className="name-sketch" viewBox="0 0 300 24" aria-hidden="true">
      <path pathLength="1" d="M4 17Q128 -1 295 6Q148 10 81 21" />
    </svg>
  );
}

export function PhotoSketch() {
  return (
    <div className="photo-sketch" aria-hidden="true">
      <svg className="photo-arrow" viewBox="0 0 180 100">
        <path pathLength="1" d="M4 66C44 80 98 66 96 31C94 2 56 22 73 51C89 78 140 60 171 24M145 29L173 21L168 48" />
      </svg>
      <svg className="photo-rays" viewBox="0 0 78 80">
        <path d="M8 48L21 6M26 57L61 19M39 72L73 63" />
      </svg>
      <svg className="photo-stars" viewBox="0 0 78 90">
        <path d="M28 5Q29 34 52 35Q29 37 28 68Q25 38 4 35Q26 31 28 5ZM61 51Q61 67 74 68Q61 69 60 85Q59 70 47 68Q59 66 61 51Z" />
      </svg>
      {/* Hand-lettered "hello, world!" */}
      <svg className="photo-note" viewBox="0 0 235 46">
        <path d="M6 4L3 31Q17 5 15 24T24 26C44 12 23 9 23 24S43 24 45 9S33 17 40 28S59 5 54 4S46 33 55 30L61 24M70 16C60 10 56 35 66 30Q75 25 70 16Q73 21 79 17M84 29L80 38
        M104 16Q100 46 114 19Q115 42 126 14M142 17C131 9 126 35 137 30Q146 25 142 17Q144 21 150 18M154 16L153 30Q158 10 165 17M168 26C181 11 176 -4 172 7S164 39 182 26M195 18Q187 8 182 23T195 23L199 4Q190 37 203 28M218 4L213 22M212 30L212 31" />
      </svg>
      <svg className="photo-smile" viewBox="0 0 60 60">
        <path d="M33 5C2 1 -7 49 24 55S68 8 30 5M23 18L22 25M37 18L36 25M16 33Q28 54 44 32" />
      </svg>
    </div>
  );
}

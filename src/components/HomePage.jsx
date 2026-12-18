import { useEffect } from 'react';
import { HERO, PACKCHECK, SITE_META } from '../data/portfolioData';
import { initScrollEffects } from '../scrollEffects';
import { BrownLeaves, ProjectMotif, TrailChapterMark, NameSketch, PhotoSketch } from './CodexArt';
import FlagshipStage from './FlagshipStage';
import PackCheckInteractive from './PackCheckInteractive';
import RoboticsOssSection from './RoboticsOssSection';
import { SocialIcon, withBase } from './SiteChrome';
import TechnicalArsenal from './TechnicalArsenal';

function ChapterHead({ num, id, title, subtitle }) {
  return (
    <div className="chapter-head" data-reveal>
      <div className="chapter-head__eyebrow">
        <span className="chapter-num">{num} / 04</span>
        <TrailChapterMark />
      </div>
      <h2 id={id} className="poster-heading" data-parallax="heading">
        {title}
      </h2>
      {subtitle && <p className="chapter-head__sub">{subtitle}</p>}
    </div>
  );
}

export default function HomePage({ baseUrl }) {
  useEffect(() => initScrollEffects(), []);

  return (
    <main id="top">
      <BrownLeaves />

      {/* 00 — Hero + Merged Short About (no college or project mentions) */}
      <section className="hero" aria-labelledby="hero-heading">
        <div className="wrap">
          <div className="hero-strip" aria-label="Focus areas">
            {HERO.eyebrow.map((item) => (
              <span key={item} className="num">{item}</span>
            ))}
          </div>

          <div className="hero-poster">
            <div className="hero__copy">
              <h1 id="hero-heading" className="hero__name">
                <span>Aniruddh</span>
                <span>Yelluri<NameSketch /></span>
              </h1>

              <div className="hero-about">
                {HERO.aboutParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="hero__actions">
                <a href="#systems" className="btn-primary">
                  {HERO.primaryCta} <span aria-hidden="true">↓</span>
                </a>
                {[[HERO.secondaryCta, SITE_META.github], ['X', SITE_META.x], ['LinkedIn', SITE_META.linkedin]].map(([name, href]) => (
                  <a key={name} href={href} target="_blank" rel="noreferrer" className="social-link" aria-label={name} title={name}>
                    <SocialIcon name={name} />
                  </a>
                ))}
              </div>
            </div>

            <div className="hero__portrait-col">
              <figure className="hero__portrait-frame" data-parallax="hero">
                <PhotoSketch />
                <img
                  src={withBase(baseUrl, 'profile-dp.webp')}
                  width={900}
                  height={900}
                  alt="Aniruddh Yelluri portrait"
                  fetchPriority="high"
                  decoding="async"
                  className="hero__portrait-img"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 01 / 04 — Flagship Systems */}
      <section id="systems" className="codex-section" aria-labelledby="systems-heading">
        <div className="wrap">
          <ChapterHead
            num="01"
            id="systems-heading"
            title="Flagship Systems"
            subtitle="Switch tabs to inspect live artifacts, stacks, and benchmarks"
          />

          <FlagshipStage baseUrl={baseUrl} />
        </div>
      </section>

      {/* 02 / 04 — Robotics & Open Source */}
      <section id="robotics" className="codex-section codex-section--tight" aria-labelledby="robotics-heading">
        <div className="wrap">
          <ChapterHead
            num="02"
            id="robotics-heading"
            title="Robotics & Open Source"
            subtitle="Embedded hardware, autonomous rovers, and upstream C++ / ROS 2 contributions"
          />

          <RoboticsOssSection baseUrl={baseUrl} />
        </div>
      </section>

      {/* 03 / 04 — Up Next · PackCheck (placed after Robotics & Open Source) */}
      <section id="next" className="codex-section codex-section--tight" aria-labelledby="next-heading">
        <div className="wrap">
          <ChapterHead num="03" id="next-heading" title="Up Next" />

          <aside className="packcheck-note packcheck-note--solo" data-reveal aria-label="PackCheck research note">
            <div className="packcheck-note__copy">
              <div className="packcheck-note__head">
                <ProjectMotif type="streams" />
                <h3>{PACKCHECK.name}</h3>
                <span className="stage-badge">{PACKCHECK.status}</span>
              </div>
              <p className="packcheck-note__question">{PACKCHECK.question}</p>
              <p className="packcheck-note__body">{PACKCHECK.body}</p>
            </div>
            <PackCheckInteractive />
          </aside>
        </div>
      </section>

      {/* 04 / 04 — Technical Arsenal / What I build with */}
      <section id="arsenal" className="codex-section codex-section--tight" aria-labelledby="arsenal-heading">
        <div className="wrap">
          <ChapterHead
            num="04"
            id="arsenal-heading"
            title="Stack"
          />

          <TechnicalArsenal />
        </div>
      </section>
    </main>
  );
}

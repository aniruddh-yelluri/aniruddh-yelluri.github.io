import { initScrollEffects } from './scrollEffects';

export function enhanceCodex() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  void reducedMotion;

  // 1. Mobile navigation menu
  const menuBtn = document.querySelector('.nav-menu-btn');
  const drawer = document.getElementById('mobile-nav-drawer');
  if (menuBtn && drawer) {
    const close = (returnFocus = false) => {
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', 'Open navigation menu');
      menuBtn.textContent = 'Menu';
      drawer.hidden = true;
      if (returnFocus) menuBtn.focus();
    };
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      if (open) close(false);
      else {
        menuBtn.setAttribute('aria-expanded', 'true');
        menuBtn.setAttribute('aria-label', 'Close navigation menu');
        menuBtn.textContent = 'Close';
        drawer.hidden = false;
      }
    });
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => close(false)));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') close(true);
    });
  }

  // 2. Flagship System Switcher (TraceFault / Helios / VectorForge / Tennis)
  const stageShell = document.querySelector('[data-stage-shell]');
  if (stageShell) {
    const tabs = Array.from(stageShell.querySelectorAll('[data-stage-tab]'));
    const panels = Array.from(stageShell.querySelectorAll('[data-stage-panel]'));
    const activateSystem = (id, moveFocus = false) => {
      tabs.forEach((t) => {
        const active = t.getAttribute('data-stage-tab') === id;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.setAttribute('tabindex', active ? '0' : '-1');
        if (active && moveFocus) t.focus();
      });
      panels.forEach((p) => {
        const show = p.getAttribute('data-stage-panel') === id;
        p.hidden = !show;
        if (show) {
          p.classList.remove('is-entering');
          void p.offsetWidth;
          p.classList.add('is-entering');
        }
      });
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activateSystem(tab.getAttribute('data-stage-tab')));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          activateSystem(tabs[(idx + 1) % tabs.length].getAttribute('data-stage-tab'), true);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          activateSystem(
            tabs[(idx - 1 + tabs.length) % tabs.length].getAttribute('data-stage-tab'),
            true
          );
        }
      });
    });
  }

  // 3. Robotics & Open Source Tab Switcher
  const tlShell = document.querySelector('[data-timeline-shell]');
  if (tlShell) {
    const tabs = Array.from(tlShell.querySelectorAll('[data-tl-tab]'));
    const panels = Array.from(tlShell.querySelectorAll('[data-tl-panel]'));
    const activateBuild = (id, moveFocus = false) => {
      tabs.forEach((t) => {
        const active = t.getAttribute('data-tl-tab') === id;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.setAttribute('tabindex', active ? '0' : '-1');
        if (active && moveFocus) t.focus();
      });
      panels.forEach((p) => {
        const show = p.getAttribute('data-tl-panel') === id;
        p.hidden = !show;
        if (show) {
          p.classList.remove('is-entering');
          void p.offsetWidth;
          p.classList.add('is-entering');
        }
      });
    };
    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activateBuild(tab.getAttribute('data-tl-tab')));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          activateBuild(tabs[(idx + 1) % tabs.length].getAttribute('data-tl-tab'), true);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          activateBuild(
            tabs[(idx - 1 + tabs.length) % tabs.length].getAttribute('data-tl-tab'),
            true
          );
        }
      });
    });
  }

  // 4. TraceFault grading toggle
  document.querySelectorAll('[data-trace-lab]').forEach((lab) => {
    const dataEl = lab.querySelector('[data-trace-views]');
    if (!dataEl) return;
    const views = JSON.parse(dataEl.textContent || '{}');
    const buttons = lab.querySelectorAll('[data-trace-mode]');
    const decisiveRows = lab.querySelectorAll('[data-decisive="true"]');
    const flags = lab.querySelectorAll('[data-decisive-flag]');
    const verdictBox = lab.querySelector('[data-trace-verdict]');
    const graderEl = lab.querySelector('[data-verdict-grader]');
    const badgeEl = lab.querySelector('[data-verdict-badge]');
    const whyEl = lab.querySelector('[data-verdict-why]');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-trace-mode');
        const view = views[mode];
        if (!view) return;
        const isFull = mode === 'fullTrace';

        buttons.forEach((b) =>
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false')
        );
        decisiveRows.forEach((r) => r.classList.toggle('is-highlighted', isFull));
        flags.forEach((f) => {
          f.textContent = isFull ? 'Rejected by policy' : 'Blocked at runtime';
        });
        if (verdictBox) {
          verdictBox.classList.toggle('is-pass', Boolean(view.passed));
          verdictBox.classList.toggle('is-fail', !view.passed);
        }
        if (graderEl) graderEl.textContent = view.graderName;
        if (badgeEl) badgeEl.textContent = view.verdict;
        if (whyEl) whyEl.textContent = view.explanation;
      });
    });
  });

  // 5. Helios runtime switcher & 4-request burst visual pulse
  document.querySelectorAll('[data-helios-lab]').forEach((lab) => {
    const dataEl = lab.querySelector('[data-helios-modes]');
    if (!dataEl) return;
    const modes = JSON.parse(dataEl.textContent || '[]');
    const buttons = lab.querySelectorAll('[data-helios-mode]');
    const queueBox = lab.querySelector('[data-helios-queue-box]');
    const execSub = lab.querySelector('[data-helios-exec-sub]');
    const latencyLabels = lab.querySelectorAll('[data-helios-exec-lat], [data-helios-mobile]');
    const readout = lab.querySelector('[data-helios-readout]');
    const fig = lab.querySelector('[data-helios-fig]');
    const burstBtn = lab.querySelector('[data-helios-burst]');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-helios-mode');
        const m = modes.find((x) => x.id === id);
        if (!m) return;
        buttons.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        lab.querySelectorAll('[data-helios-row]').forEach((row) => {
          row.classList.toggle('is-selected-row', row.getAttribute('data-helios-row') === id);
        });
        if (queueBox) {
          queueBox.setAttribute('class', id === 'pytorch-cpu' ? 'svg-box-dashed' : 'svg-box-accent');
        }
        if (execSub) execSub.textContent = m.shortLabel;
        latencyLabels.forEach(label => { label.textContent = `Mean ${m.mean} · p95 ${m.p95}`; });
        if (readout) {
          readout.innerHTML = '';
          const strong = document.createElement('strong');
          strong.textContent = `${m.shortLabel}: `;
          readout.append(strong, document.createTextNode(m.note));
        }
      });
    });

    if (burstBtn && fig) {
      let burstTimer = 0;
      burstBtn.addEventListener('click', () => {
        fig.classList.remove('is-bursting');
        void fig.offsetWidth;
        fig.classList.add('is-bursting');
        window.clearTimeout(burstTimer);
        burstTimer = window.setTimeout(() => fig.classList.remove('is-bursting'), 1400);
      });
    }
  });

  // 6. VectorForge nprobe crosshair & table sync
  document.querySelectorAll('[data-vf-lab]').forEach((lab) => {
    const dataEl = lab.querySelector('[data-vf-points]');
    if (!dataEl) return;
    const coords = JSON.parse(dataEl.textContent || '[]');
    const buttons = lab.querySelectorAll('[data-vf-probe]');
    const crossX = lab.querySelector('[data-vf-cross-x]');
    const crossY = lab.querySelector('[data-vf-cross-y]');
    const halo = lab.querySelector('[data-vf-halo]');
    lab.querySelectorAll('[data-vf-hit]').forEach(point => {
      point.addEventListener('click', () => {
        lab.querySelector(`[data-vf-probe="${point.dataset.vfHit}"]`)?.click();
      });
    });
    const readout = lab.querySelector('[data-vf-readout]');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const probe = Number(btn.getAttribute('data-vf-probe'));
        const pt = coords.find((c) => c.nprobe === probe);
        if (!pt) return;

        buttons.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        if (crossX) {
          crossX.setAttribute('x1', pt.cx);
          crossX.setAttribute('x2', pt.cx);
        }
        if (crossY) {
          crossY.setAttribute('y1', pt.cy);
          crossY.setAttribute('y2', pt.cy);
        }
        if (halo) {
          halo.setAttribute('cx', pt.cx);
          halo.setAttribute('cy', pt.cy);
        }
        lab.querySelectorAll('[data-search-row]').forEach(row => {
          row.classList.toggle('is-current', Number(row.dataset.searchRow) === probe);
        });
        lab.querySelectorAll('[data-vf-row]').forEach((row) => {
          row.classList.toggle('is-selected-row', Number(row.getAttribute('data-vf-row')) === probe);
        });
        if (readout) {
          readout.textContent = pt.summary;
        }
      });
    });
  });

  // 7. Tennis Game Analysis image toggle
  document.querySelectorAll('[data-tennis-lab]').forEach((lab) => {
    const dataEl = lab.querySelector('[data-tennis-assets]');
    if (!dataEl) return;
    const assets = JSON.parse(dataEl.textContent || '[]');
    const buttons = lab.querySelectorAll('[data-tennis-btn]');
    const img = lab.querySelector('[data-tennis-img]');
    const cap = lab.querySelector('[data-tennis-cap]');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-tennis-btn');
        const asset = assets.find((a) => a.id === id);
        if (!asset) return;
        buttons.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        if (img) {
          img.src = asset.resolvedSrc;
          img.width = asset.width;
          img.height = asset.height;
          img.alt = asset.alt;
        }
        if (cap) cap.textContent = asset.caption;
      });
    });
  });

  // 8. PackCheck mask leakage toggle
  document.querySelectorAll('[data-packcheck-lab]').forEach((lab) => {
    const buttons = lab.querySelectorAll('[data-packcheck-mode]');
    const barrier = lab.querySelector('[data-packcheck-barrier]');
    const leak = lab.querySelector('[data-packcheck-leak]');
    const readout = lab.querySelector('[data-packcheck-readout]');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const isFaulty = btn.getAttribute('data-packcheck-mode') === 'faulty';
        buttons.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        if (barrier) barrier.setAttribute('opacity', isFaulty ? '0.25' : '0.85');
        if (leak) leak.setAttribute('opacity', isFaulty ? '1' : '0');
        if (readout) {
          readout.textContent = isFaulty
            ? 'Target defect: cross-example attention leaks from A′ into B, shifting B’s logits (planned test - no run data yet).'
            : 'Clean control: document boundary blocks attention across examples; B’s logits stay identical across [A][B], [A′][B], and isolated [B].';
        }
      });
    });
  });

  // 9. Copy email with accessible feedback and selection fallback
  const copyBtn = document.querySelector('.copy-btn');
  const emailLink = document.querySelector('.email-link');
  const feedbackEl = document.querySelector('.copy-feedback');
  if (copyBtn && emailLink) {
    let timer = 0;
    copyBtn.addEventListener('click', async () => {
      const email = emailLink.textContent.trim();
      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
          copied = true;
        } else {
          throw new Error('no-clipboard');
        }
      } catch {
        if (window.getSelection) {
          const range = document.createRange();
          range.selectNodeContents(emailLink);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
          try {
            copied = document.execCommand('copy');
          } catch {
            copied = false;
          }
        }
      }
      copyBtn.textContent = copied ? 'Copied' : 'Copy email';
      if (feedbackEl) {
        feedbackEl.textContent = copied ? `Copied ${email}` : 'Email selected - press Ctrl+C';
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        copyBtn.textContent = 'Copy email';
        if (feedbackEl) feedbackEl.textContent = '';
      }, 3200);
    });
  }

  // 10. Scroll progress bar, GPU parallax & IntersectionObserver reveals
  initScrollEffects();
}

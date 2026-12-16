/* =========================================================
   [SECTOR 00: GLOBAL SNAP & SECTION ENGINE]
   ========================================================= */
const snapContainer = document.getElementById('snap-container');
const sections = document.querySelectorAll('.stage-section');
const dots = document.querySelectorAll('.dot');
const navLinks = document.querySelectorAll('.site-nav a');

window.addEventListener('DOMContentLoaded', () => {
  requestAnimationFrame(() => {
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-ready');
    if (sections[0]) {
      sections[0].classList.add('is-active');
    }
  });
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        sections.forEach((sec) => sec.classList.remove('is-active'));
        entry.target.classList.add('is-active');

        const activeId = entry.target.id;
        dots.forEach((dot) => {
          dot.classList.toggle('is-active', dot.dataset.target === activeId);
        });
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
        });
      }
    });
  },
  {
    root: snapContainer,
    threshold: 0.55
  }
);

sections.forEach((sec) => sectionObserver.observe(sec));

dots.forEach((dot) => {
  dot.addEventListener('click', () => {
    const targetSection = document.getElementById(dot.dataset.target);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
/* --- [END SECTOR 00] --- */


/* --- [SLIDE 01 SCRIPT HOOK] --- */
const slide01El = document.getElementById('sec-01');
/* --- [END SLIDE 01 SCRIPT HOOK] --- */

/* --- [SLIDE 02 SCRIPT HOOK] --- */
const slide02El = document.getElementById('sec-02');
if (slide02El) {
  const s02Cards = slide02El.querySelectorAll('.s02-card');
  const s02Inds = slide02El.querySelectorAll('.s02-ind');
  const s02Prev = slide02El.querySelector('.s02-prev');
  const s02Next = slide02El.querySelector('.s02-next');
  let s02Current = 0;

  const showS02Card = (index) => {
    if (!s02Cards.length) return;
    s02Current = (index + s02Cards.length) % s02Cards.length;
    s02Cards.forEach((card, i) => card.classList.toggle('is-current', i === s02Current));
    s02Inds.forEach((dot, i) => dot.classList.toggle('is-current', i === s02Current));
  };

  if (s02Prev) s02Prev.addEventListener('click', () => showS02Card(s02Current - 1));
  if (s02Next) s02Next.addEventListener('click', () => showS02Card(s02Current + 1));
  s02Inds.forEach((dot, i) => {
    dot.addEventListener('click', () => showS02Card(i));
  });
}
/* --- [END SLIDE 02 SCRIPT HOOK] --- */

/* --- [SLIDE 03 SCRIPT HOOK] --- */
const slide03El = document.getElementById('sec-03');
if (slide03El) {
  const s03Nodes = slide03El.querySelectorAll('.s03-node');
  const s03Entries = slide03El.querySelectorAll('.s03-entry');
  const s03Fill = slide03El.querySelector('.s03-track-fill');
  const s03Prev = slide03El.querySelector('.s03-prev');
  const s03Next = slide03El.querySelector('.s03-next');
  let s03Current = 0;

  const setS03Chapter = (index) => {
    if (!s03Entries.length) return;
    s03Current = (index + s03Entries.length) % s03Entries.length;

    s03Nodes.forEach((node, i) => {
      node.classList.toggle('is-current', i === s03Current);
      node.classList.toggle('is-passed', i <= s03Current);
      node.setAttribute('aria-selected', i === s03Current ? 'true' : 'false');
    });

    s03Entries.forEach((entry, i) => {
      entry.classList.toggle('is-current', i === s03Current);
    });

    if (s03Fill && s03Nodes.length > 1) {
      const pct = (s03Current / (s03Nodes.length - 1)) * 100;
      s03Fill.style.width = `${pct}%`;
    }
  };

  s03Nodes.forEach((node, i) => {
    node.addEventListener('click', () => setS03Chapter(i));
  });
  if (s03Prev) s03Prev.addEventListener('click', () => setS03Chapter(s03Current - 1));
  if (s03Next) s03Next.addEventListener('click', () => setS03Chapter(s03Current + 1));
}
/* --- [END SLIDE 03 SCRIPT HOOK] --- */

/* --- [SLIDE 04 SCRIPT HOOK] --- */
const slide04El = document.getElementById('sec-04');
if (slide04El) {
  const s04Panels = slide04El.querySelectorAll('.s04-panel');
  const s04Tabs = slide04El.querySelectorAll('.s04-tab');
  const s04Modal = slide04El.querySelector('#s04VideoModal');
  const s04Video = slide04El.querySelector('.s04-video');
  const s04CloseBtn = slide04El.querySelector('.s04-close-btn');
  const s04Backdrop = slide04El.querySelector('.s04-modal-backdrop');
  let s04Current = 0;

  const setS04Item = (index) => {
    if (!s04Panels.length) return;
    s04Current = (index + s04Panels.length) % s04Panels.length;
    s04Panels.forEach((panel, i) => panel.classList.toggle('is-current', i === s04Current));
    s04Tabs.forEach((tab, i) => tab.classList.toggle('is-current', i === s04Current));
  };

  s04Tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => setS04Item(i));
  });

  const openS04Video = (panel) => {
    if (!s04Modal || !s04Video || !panel) return;
    const videoSrc = panel.getAttribute('data-video') || '';
    const posterSrc = panel.getAttribute('data-poster') || '';
    if (posterSrc) s04Video.setAttribute('poster', posterSrc);
    s04Video.src = videoSrc;
    s04Modal.classList.add('is-open');
    s04Modal.setAttribute('aria-hidden', 'false');
    if (videoSrc) {
      s04Video.play().catch(() => {});
    }
  };

  const closeS04Video = () => {
    if (!s04Modal || !s04Video) return;
    s04Video.pause();
    s04Video.removeAttribute('src');
    s04Video.load();
    s04Modal.classList.remove('is-open');
    s04Modal.setAttribute('aria-hidden', 'true');
  };

  slide04El.querySelectorAll('.s04-thumb-btn').forEach((btn, i) => {
    btn.addEventListener('click', () => openS04Video(s04Panels[i]));
  });

  if (s04CloseBtn) s04CloseBtn.addEventListener('click', closeS04Video);
  if (s04Backdrop) s04Backdrop.addEventListener('click', closeS04Video);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && s04Modal && s04Modal.classList.contains('is-open')) {
      closeS04Video();
    }
  });
}
/* --- [END SLIDE 04 SCRIPT HOOK] --- */

/* --- [SLIDE 05 SCRIPT HOOK] --- */
const slide05El = document.getElementById('sec-05');
if (slide05El) {
  const s05Scenes = slide05El.querySelectorAll('.s05-scene');
  const s05Captions = slide05El.querySelectorAll('.s05-caption-item');
  const s05Nodes = slide05El.querySelectorAll('.s05-node');
  const s05RoadActive = slide05El.querySelector('#s05RoadActive');

  // Approximate path progress fractions matching each node's X position along the curve
  const s05StopRatios = [0.2, 0.36, 0.53, 0.7, 0.84, 0.94];
  let s05RoadLen = 0;

  if (s05RoadActive && typeof s05RoadActive.getTotalLength === 'function') {
    s05RoadLen = s05RoadActive.getTotalLength();
    s05RoadActive.style.strokeDasharray = `${s05RoadLen}`;
    s05RoadActive.style.strokeDashoffset = `${s05RoadLen * (1 - s05StopRatios[0])}`;
  }

  const setS05Location = (index) => {
    if (!s05Scenes.length) return;
    const target = (index + s05Scenes.length) % s05Scenes.length;

    s05Scenes.forEach((scene, i) => {
      const active = i === target;
      scene.classList.toggle('is-current', active);
      const vid = scene.querySelector('video');
      if (vid) {
        if (active) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      }
    });

    s05Captions.forEach((cap, i) => cap.classList.toggle('is-current', i === target));
    s05Nodes.forEach((node, i) => node.classList.toggle('is-current', i === target));

    if (s05RoadActive && s05RoadLen > 0) {
      const ratio = s05StopRatios[target] ?? 1;
      s05RoadActive.style.strokeDashoffset = `${s05RoadLen * (1 - ratio)}`;
    }
  };

  s05Nodes.forEach((node, i) => {
    node.addEventListener('click', () => setS05Location(i));
  });

  // Start first scene's ambient video when available
  setS05Location(0);
}
/* --- [END SLIDE 05 SCRIPT HOOK] --- */

/* --- [SLIDE 06 SCRIPT HOOK] --- */
const slide06El = document.getElementById('sec-06');
/* --- [END SLIDE 06 SCRIPT HOOK] --- */

/* --- [SLIDE 07 SCRIPT HOOK] --- */
const slide07El = document.getElementById('sec-07');
if (slide07El) {
  const s07Visuals = slide07El.querySelectorAll('.s07-visual');
  const s07Articles = slide07El.querySelectorAll('.s07-article');
  const s07Btns = slide07El.querySelectorAll('.s07-nav-btn');

  const setS07Tab = (index) => {
    if (!s07Articles.length) return;
    const target = (index + s07Articles.length) % s07Articles.length;
    s07Visuals.forEach((v, i) => v.classList.toggle('is-current', i === target));
    s07Articles.forEach((a, i) => a.classList.toggle('is-current', i === target));
    s07Btns.forEach((b, i) => b.classList.toggle('is-current', i === target));
  };

  s07Btns.forEach((btn, i) => {
    btn.addEventListener('click', () => setS07Tab(i));
  });
}
/* --- [END SLIDE 07 SCRIPT HOOK] --- */

/* --- [SLIDE 08 SCRIPT HOOK] --- */
const slide08El = document.getElementById('sec-08');
if (slide08El) {
  const s08Media = slide08El.querySelectorAll('.s08-media-item');
  const s08Chars = slide08El.querySelectorAll('.s08-char-item');
  const s08Infos = slide08El.querySelectorAll('.s08-info-item');
  const s08Btns = slide08El.querySelectorAll('.s08-menu-btn');

  const setS08Item = (index) => {
    if (!s08Btns.length) return;
    const target = (index + s08Btns.length) % s08Btns.length;

    s08Media.forEach((m, i) => {
      const active = i === target;
      m.classList.toggle('is-current', active);
      const vid = m.querySelector('video');
      if (vid) {
        if (active) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      }
    });

    s08Chars.forEach((c, i) => c.classList.toggle('is-current', i === target));
    s08Infos.forEach((info, i) => info.classList.toggle('is-current', i === target));
    s08Btns.forEach((btn, i) => btn.classList.toggle('is-current', i === target));
  };

  s08Btns.forEach((btn, i) => {
    btn.addEventListener('click', () => setS08Item(i));
  });

  setS08Item(0);
}
/* --- [END SLIDE 08 SCRIPT HOOK] --- */

/* --- [SLIDE 09 SCRIPT HOOK] --- */
const slide09El = document.getElementById('sec-09');
/* --- [END SLIDE 09 SCRIPT HOOK] --- */

/* --- [SLIDE 10 SCRIPT HOOK] --- */
const slide10El = document.getElementById('sec-10');
/* --- [END SLIDE 10 SCRIPT HOOK] --- */

/* =========================================================
   NON-DESTRUCTIVE OVERLAY: 1-SLIDE SCROLL LOCK + ANIM REPLAY
   ========================================================= */
(() => {
  const LOCK_MS = 750;
  let locked = false;
  let touchY = 0;

  const getSlides = () => {
    const els = Array.from(document.querySelectorAll('.stage-section, section[id^="sec"]'));
    // Deduplicate if both classes/selectors match the same element
    return Array.from(new Set(els));
  };

  const getActiveIndex = (slides) => {
    const activeIdx = slides.findIndex(
      (s) => s.classList.contains('is-active') || s.classList.contains('active')
    );
    if (activeIdx !== -1) return activeIdx;

    // Fallback: closest slide to top of viewport / container
    let bestIdx = 0;
    let bestDist = Infinity;
    slides.forEach((s, i) => {
      const dist = Math.abs(s.getBoundingClientRect().top);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    });
    return bestIdx;
  };

  const replaySlideAnimations = (slide) => {
    if (!slide) return;
    const targets = slide.querySelectorAll(
      '[style*="animation"], .content-panel, .prop-left, .prop-right, [class*="fade"], [class*="reveal"], [class*="slide-in"]'
    );
    targets.forEach((el) => {
      el.style.animation = 'none';
      void el.offsetWidth;
      el.style.animation = '';
    });
  };

  const stepSlide = (dir) => {
    if (locked) return;
    const slides = getSlides();
    if (!slides.length) return;

    const current = getActiveIndex(slides);
    const next = Math.max(0, Math.min(slides.length - 1, current + dir));
    if (next === current) return;

    locked = true;
    const targetSlide = slides[next];

    // Trigger scroll / click into target slide using existing mechanisms
    const matchingDot =
      document.querySelector(`[data-slide="${next}"], [data-index="${next}"], .dot-nav button:nth-child(${next + 1}), .side-dots button:nth-child(${next + 1})`) ||
      document.querySelector(`a[href="#${targetSlide.id}"]`);

    if (matchingDot) {
      matchingDot.click();
    } else {
      targetSlide.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    window.setTimeout(() => {
      replaySlideAnimations(targetSlide);
    }, 180);

    window.setTimeout(() => {
      locked = false;
    }, LOCK_MS);
  };

  // Block multi-slide wheel bursts while locked or mid-step
  window.addEventListener(
    'wheel',
    (e) => {
      if (Math.abs(e.deltaY) < 15) return;
      e.preventDefault();
      if (locked) return;
      stepSlide(e.deltaY > 0 ? 1 : -1);
    },
    { passive: false, capture: true }
  );

  // Single-slide touch swipe on mobile
  window.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length === 1) touchY = e.touches[0].clientY;
    },
    { passive: true }
  );

  window.addEventListener(
    'touchend',
    (e) => {
      if (locked || !e.changedTouches.length) return;
      const diff = touchY - e.changedTouches[0].clientY;
      if (Math.abs(diff) > 45) {
        stepSlide(diff > 0 ? 1 : -1);
      }
    },
    { passive: true }
  );

  // Keyboard Up/Down one slide at a time
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      stepSlide(1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      stepSlide(-1);
    }
  });
})();
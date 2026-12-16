/* =========================================================
   [SECTOR 00: GLOBAL SNAP & SECTION ENGINE]
   ========================================================= */
/* =========================================================
   WWM-STYLE 1-SLIDE-PER-SCROLL LOCKED ENGINE
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const sections = Array.from(document.querySelectorAll('.stage-section'));
  const navLinks = Array.from(document.querySelectorAll('.top-nav a[href^="#sec-"], nav a[href^="#sec-"]'));
  const dotButtons = Array.from(document.querySelectorAll('.side-dots button, .dot-nav button, [data-slide-target]'));

  if (!sections.length) return;

  let currentIndex = 0;
  let isTransitioning = false;
  const LOCK_DURATION_MS = 820; // Locks scroll until slide fully arrives

  // Pause all videos inside non-active slides to save CPU/GPU & battery
  const syncSlideMedia = (activeIdx) => {
    sections.forEach((sec, idx) => {
      const videos = sec.querySelectorAll('video');
      videos.forEach((vid) => {
        if (idx === activeIdx) {
          // Only play video if it belongs to the currently selected sub-tab (or has no sub-tab class)
          const parentSlide = vid.closest('[class*="-scene"], [class*="-media-item"]');
          if (!parentSlide || parentSlide.classList.contains('is-current')) {
            vid.play().catch(() => {});
          }
        } else {
          vid.pause();
        }
      });
    });
  };

  // Update header links, side dots, and URL hash cleanly
  const updateChrome = (index) => {
    const activeId = sections[index].id;

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${activeId}`);
    });

    dotButtons.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });

    if (activeId && window.location.hash !== `#${activeId}`) {
      history.replaceState(null, '', `#${activeId}`);
    }
  };

  // Core slide transition: strictly moves to targetIndex and locks until settled
  const goToSlide = (targetIndex, instant = false) => {
    const clamped = Math.max(0, Math.min(sections.length - 1, targetIndex));
    if (!instant && (isTransitioning || clamped === currentIndex)) return;

    const prevIndex = currentIndex;
    currentIndex = clamped;

    if (!instant) {
      isTransitioning = true;
    }

    sections.forEach((sec, idx) => {
      sec.classList.remove('is-active', 'is-leaving', 'is-above', 'is-below');

      if (idx === currentIndex) {
        // Force a 1-frame reflow so CSS entrance animations replay cleanly every time
        void sec.offsetWidth;
        sec.classList.add('is-active');
      } else if (!instant && idx === prevIndex) {
        sec.classList.add('is-leaving');
        sec.classList.add(idx < currentIndex ? 'is-above' : 'is-below');
      } else {
        sec.classList.add(idx < currentIndex ? 'is-above' : 'is-below');
      }
    });

    updateChrome(currentIndex);
    syncSlideMedia(currentIndex);

    if (!instant) {
      window.setTimeout(() => {
        sections[prevIndex]?.classList.remove('is-leaving');
        isTransitioning = false;
      }, LOCK_DURATION_MS);
    }
  };

  // 1. MOUSE WHEEL / TRACKPAD: Strictly ±1 slide per gesture, locked during transition
  let wheelCooldown = false;
  window.addEventListener(
    'wheel',
    (e) => {
      // Allow scrolling inside genuinely overflowing inner boxes on mobile if needed
      const scrollableInner = e.target.closest('.s06-frame');
      if (scrollableInner && scrollableInner.scrollHeight > scrollableInner.clientHeight) {
        const atTop = scrollableInner.scrollTop <= 0 && e.deltaY < 0;
        const atBottom =
          scrollableInner.scrollTop + scrollableInner.clientHeight >= scrollableInner.scrollHeight - 2 &&
          e.deltaY > 0;
        if (!atTop && !atBottom) return;
      }

      e.preventDefault();
      if (isTransitioning || wheelCooldown) return;
      if (Math.abs(e.deltaY) < 18) return; // Ignore tiny accidental trackpad jitter

      wheelCooldown = true;
      window.setTimeout(() => {
        wheelCooldown = false;
      }, LOCK_DURATION_MS);

      if (e.deltaY > 0) {
        goToSlide(currentIndex + 1);
      } else {
        goToSlide(currentIndex - 1);
      }
    },
    { passive: false }
  );

  // 2. TOUCH SWIPE (MOBILE & TABLET): Strictly ±1 slide per swipe, locked during transition
  let touchStartY = 0;
  let touchStartX = 0;

  window.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) return;
      touchStartY = e.touches[0].clientY;
      touchStartX = e.touches[0].clientX;
    },
    { passive: true }
  );

  window.addEventListener(
    'touchend',
    (e) => {
      if (isTransitioning || !e.changedTouches.length) return;
      const deltaY = touchStartY - e.changedTouches[0].clientY;
      const deltaX = touchStartX - e.changedTouches[0].clientX;

      // Ignore horizontal swipes (e.g., carousels) or tiny taps
      if (Math.abs(deltaY) < 42 || Math.abs(deltaY) < Math.abs(deltaX)) return;

      if (deltaY > 0) {
        goToSlide(currentIndex + 1);
      } else {
        goToSlide(currentIndex - 1);
      }
    },
    { passive: true }
  );

  // 3. KEYBOARD ARROWS / PAGE UP / PAGE DOWN
  window.addEventListener('keydown', (e) => {
    if (isTransitioning) return;
    if (['ArrowDown', 'PageDown', ' '].includes(e.key)) {
      e.preventDefault();
      goToSlide(currentIndex + 1);
    } else if (['ArrowUp', 'PageUp'].includes(e.key)) {
      e.preventDefault();
      goToSlide(currentIndex - 1);
    }
  });

  // 4. TOP NAVBAR & SIDE DOTS CLICK HANDLERS
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href')?.replace('#', '');
      const idx = sections.findIndex((s) => s.id === targetId);
      if (idx !== -1) {
        e.preventDefault();
        goToSlide(idx);
      }
    });
  });

  dotButtons.forEach((dot, idx) => {
    dot.addEventListener('click', (e) => {
      e.preventDefault();
      const explicitTarget = dot.getAttribute('data-slide-target');
      if (explicitTarget) {
        const foundIdx = sections.findIndex((s) => s.id === explicitTarget.replace('#', ''));
        if (foundIdx !== -1) return goToSlide(foundIdx);
      }
      goToSlide(idx);
    });
  });

  // Initialize from URL hash if present, else Slide 01
  const initialHash = window.location.hash.replace('#', '');
  const initialIdx = Math.max(
    0,
    sections.findIndex((s) => s.id === initialHash)
  );
  goToSlide(initialIdx, true);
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
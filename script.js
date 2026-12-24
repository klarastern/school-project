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

/* =========================================================
   TOP NAV SMOOTH GLIDE BRIDGE (PREVENTS INSTANT TELEPORT)
   ========================================================= */
(() => {
  const topLinks = document.querySelectorAll(
    'header a[href^="#"], .top-nav a[href^="#"], [class*="nav"] a[href^="#"], [class*="header"] a[href^="#"]'
  );

  topLinks.forEach((link) => {
    link.addEventListener(
      'click',
      (e) => {
        const rawHash = link.getAttribute('href');
        if (!rawHash || rawHash === '#') return;

        // Match either exact ID or space/dash variants (e.g. #sec-09 vs #sec 09)
        const cleanId = decodeURIComponent(rawHash).replace(/^#/, '').trim();
        const targetEl =
          document.getElementById(cleanId) ||
          document.getElementById(cleanId.replace(/\s+/g, '-')) ||
          Array.from(document.querySelectorAll('section, .stage-section')).find(
            (sec) => (sec.id || '').replace(/[\s-]+/g, '') === cleanId.replace(/[\s-]+/g, '')
          );

        if (!targetEl) return;
        e.preventDefault();
        e.stopImmediatePropagation();

        // Try clicking a corresponding side-dot if one exists so existing state sync runs
        const allSlides = Array.from(document.querySelectorAll('.stage-section, section[id^="sec"]'));
        const idx = allSlides.indexOf(targetEl);
        const dot =
          idx !== -1
            ? document.querySelector(
                `.side-dots > :nth-child(${idx + 1}), .dot-nav > :nth-child(${idx + 1}), [data-slide="${idx + 1}"], [data-slide="${idx}"]`
              )
            : null;

        if (dot && typeof dot.click === 'function') {
          dot.click();
        } else {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      },
      true
    );
  });
})();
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

/* =========================================================
   [SLIDE 09 SCRIPT HOOK] — 5-COLUMN INTERFACE & LIBRARY HOOK
   ========================================================= */
(() => {
  const cols = Array.from(document.querySelectorAll('.slide-09 .s09-col'));
  if (!cols.length) return;

  cols.forEach((col) => {
    const video = col.querySelector('.s09-col-video');
    const source = video ? video.querySelector('source') : null;
    const presetSrc = source ? source.getAttribute('data-src') : '';

    // Activate <video> automatically only when data-src is populated later
    if (video && source && presetSrc && !source.getAttribute('src')) {
      source.setAttribute('src', presetSrc);
      video.load();
      col.classList.add('has-video');
    }

    col.addEventListener('mouseenter', () => {
      if (col.classList.contains('has-video') && video) {
        video.play().catch(() => {});
      }
    });

    col.addEventListener('mouseleave', () => {
      if (col.classList.contains('has-video') && video) {
        video.pause();
      }
    });

    col.addEventListener('click', () => {
      const key = col.getAttribute('data-library-key') || 'col-01';
      // Backbone placeholder: replace or extend window.onSlide09LibrarySelect later
      if (typeof window.onSlide09LibrarySelect === 'function') {
        window.onSlide09LibrarySelect(key, col);
      } else {
        col.dataset.lastClicked = key;
      }
    });
  });
})();

/* --- [SLIDE 10 SCRIPT HOOK] --- */
const slide10El = document.getElementById('sec-10');
/* --- [END SLIDE 10 SCRIPT HOOK] --- */

/* =========================================================
   1-SLIDE SCROLL LOCK, SPEED & ANIMATION REPLAY (TIGHTENED)
   ========================================================= */
(() => {
  const GLIDE_MS = 700;       // Slide travel time in ms
  const LOCK_MS = 820;        // Input lock time per step (keep slightly above GLIDE_MS)
  const WHEEL_THRESHOLD = 24; // Ignores tiny trackpad micro-movements
  const SWIPE_THRESHOLD = 42; // Minimum vertical swipe distance on touchscreens

  let isLocked = false;
  let lockTimer = null;
  let activeRaf = null;
  let touchStartY = 0;
  let touchStartX = 0;
  let touchAxis = null; // 'y' | 'x' | null

  const getSlides = () => {
    const raw = Array.from(
      document.querySelectorAll('.stage-section, section[id^="sec"]')
    );
    return raw.filter((el, idx) => raw.indexOf(el) === idx);
  };

  const getScrollContainer = (slides) => {
    if (!slides.length) return window;
    const parent = slides[0].parentElement;
    if (parent && parent !== document.body && parent !== document.documentElement) {
      const style = window.getComputedStyle(parent);
      const canScrollY =
        (style.overflowY === 'auto' || style.overflowY === 'scroll') &&
        parent.scrollHeight > parent.clientHeight + 4;
      if (canScrollY) return parent;
    }
    return window;
  };

  const setScrollPos = (container, pos) => {
    if (container === window) {
      window.scrollTo(0, pos);
    } else {
      container.scrollTop = pos;
    }
  };

  const getScrollPos = (container) =>
    container === window ? window.scrollY : container.scrollTop;

  const getSlideTargetPos = (slide, container) => {
    const containerTop =
      container === window ? 0 : container.getBoundingClientRect().top;
    return getScrollPos(container) + (slide.getBoundingClientRect().top - containerTop);
  };

  const getCurrentSlideIndex = (slides, container) => {
    const containerTop =
      container === window ? 0 : container.getBoundingClientRect().top;

    let bestIndex = 0;
    let smallestDistance = Infinity;

    slides.forEach((slide, idx) => {
      const dist = Math.abs(slide.getBoundingClientRect().top - containerTop);
      if (dist < smallestDistance) {
        smallestDistance = dist;
        bestIndex = idx;
      }
    });

    return bestIndex;
  };

  const replayAnimations = (slide) => {
    if (!slide) return;
    const animatedEls = slide.querySelectorAll(
      '.content-panel, .prop-left, .prop-right, [class*="anim"]'
    );
    animatedEls.forEach((el) => {
      el.style.animation = 'none';
      void el.offsetWidth;
      el.style.animation = '';
    });
  };

  const setActiveSlideState = (slides, targetIndex) => {
    slides.forEach((slide, idx) => {
      slide.classList.toggle('is-active', idx === targetIndex);
    });
    replayAnimations(slides[targetIndex]);
  };

  const glideToSlide = (slide, container, onComplete, duration = GLIDE_MS) => {
    if (activeRaf) cancelAnimationFrame(activeRaf);

    const startScrollTop = getScrollPos(container);
    const targetScrollTop = getSlideTargetPos(slide, container);
    const startTime = performance.now();
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const frame = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const nextPos =
        startScrollTop + (targetScrollTop - startScrollTop) * easeOutCubic(progress);

      setScrollPos(container, nextPos);

      if (progress < 1) {
        activeRaf = requestAnimationFrame(frame);
      } else {
        // Hard-snap to exact slide top so rapid swipes/scrollbars can't drift mid-slide
        setScrollPos(container, getSlideTargetPos(slide, container));
        activeRaf = null;
        if (typeof onComplete === 'function') onComplete();
      }
    };

    activeRaf = requestAnimationFrame(frame);
  };

  const armLock = () => {
    isLocked = true;
    if (lockTimer) window.clearTimeout(lockTimer);
    lockTimer = window.setTimeout(() => {
      isLocked = false;
    }, LOCK_MS);
  };

  const stepSlide = (direction) => {
    if (isLocked) return;

    const slides = getSlides();
    if (slides.length <= 1) return;

    const container = getScrollContainer(slides);
    const currentIdx = getCurrentSlideIndex(slides, container);
    const nextIdx = Math.max(0, Math.min(slides.length - 1, currentIdx + direction));

    if (nextIdx === currentIdx) return;

    armLock();
    setActiveSlideState(slides, nextIdx);

    glideToSlide(slides[nextIdx], container, () => {
      // Ensure final landing position is exact once glide completes
      setScrollPos(container, getSlideTargetPos(slides[nextIdx], container));
    }, GLIDE_MS);
  };

  const isInsideScrollableChild = (target, deltaY) => {
    let el = target instanceof Element ? target : null;
    while (el && !el.matches('.stage-section, section[id^="sec"]')) {
      const style = window.getComputedStyle(el);
      if (
        (style.overflowY === 'auto' || style.overflowY === 'scroll') &&
        el.scrollHeight > el.clientHeight + 2
      ) {
        const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
        const atTop = el.scrollTop <= 2;
        if ((deltaY > 0 && !atBottom) || (deltaY < 0 && !atTop)) {
          return true;
        }
      }
      el = el.parentElement;
    }
    return false;
  };

  // 1. Wheel / Trackpad: Always block extra scroll during lock or 1-slide step
  window.addEventListener(
    'wheel',
    (e) => {
      if (isInsideScrollableChild(e.target, e.deltaY)) return;
      if (Math.abs(e.deltaY) < WHEEL_THRESHOLD && !isLocked) return;

      e.preventDefault();
      if (isLocked || Math.abs(e.deltaY) < WHEEL_THRESHOLD) return;

      stepSlide(e.deltaY > 0 ? 1 : -1);
    },
    { passive: false }
  );

  // 2. Touch Swipe (Mobile & Trackpad Touch): Lock vertical drag & step 1 slide
  window.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) return;
      touchStartY = e.touches[0].clientY;
      touchStartX = e.touches[0].clientX;
      touchAxis = null;
    },
    { passive: true }
  );

  window.addEventListener(
    'touchmove',
    (e) => {
      if (e.touches.length !== 1) return;
      const dy = e.touches[0].clientY - touchStartY;
      const dx = e.touches[0].clientX - touchStartX;

      if (!touchAxis && (Math.abs(dy) > 10 || Math.abs(dx) > 10)) {
        touchAxis = Math.abs(dy) >= Math.abs(dx) ? 'y' : 'x';
      }

      if (touchAxis === 'y' && !isInsideScrollableChild(e.target, -dy)) {
        e.preventDefault();
      }
    },
    { passive: false }
  );

  window.addEventListener(
    'touchend',
    (e) => {
      if (!e.changedTouches.length) return;
      const dy = touchStartY - e.changedTouches[0].clientY;
      const dx = touchStartX - e.changedTouches[0].clientX;

      const wasVertical = touchAxis === 'y' || Math.abs(dy) >= Math.abs(dx);
      touchAxis = null;

      if (!wasVertical || Math.abs(dy) < SWIPE_THRESHOLD) return;
      if (isInsideScrollableChild(e.target, dy)) return;
      if (isLocked) return;

      stepSlide(dy > 0 ? 1 : -1);
    },
    { passive: true }
  );

  // 3. Keyboard navigation: 1 slide at a time
  window.addEventListener('keydown', (e) => {
    if (['ArrowDown', 'PageDown', 'ArrowUp', 'PageUp'].includes(e.key)) {
      e.preventDefault();
    }
    if (isLocked) return;

    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      stepSlide(1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      stepSlide(-1);
    }
  });
})();

/* =========================================================
   UNIFORM VIEWPORT SCALE CALCULATOR (PHONE / LAPTOP / TV)
   ========================================================= */
(() => {
  const DESIGN_W = 1440;
  const DESIGN_H = 820;
  const SAFE_MARGIN = 0.96; // Slight breathing room so edges don't clip on TV overscan

  const updateStageScale = () => {
    const vw = window.innerWidth || DESIGN_W;
    const vh = window.innerHeight || DESIGN_H;

    const scaleX = (vw * SAFE_MARGIN) / DESIGN_W;
    const scaleY = (vh * SAFE_MARGIN) / DESIGN_H;
    const uniformScale = Math.min(scaleX, scaleY);

    document.documentElement.style.setProperty(
      '--stage-scale',
      uniformScale.toFixed(4)
    );
  };

  updateStageScale();
  window.addEventListener('resize', updateStageScale, { passive: true });
  window.addEventListener('orientationchange', updateStageScale, { passive: true });
})();

/* =========================================================
   TOP NAV DIRECT SLIDE RESOLVER (FIXES #09 & #10 CLICKS)
   ========================================================= */
(() => {
  const getAllSlides = () => {
    const list = Array.from(
      document.querySelectorAll('.stage-section, section[id^="sec"], [data-slide]')
    );
    // Deduplicate while keeping DOM order
    return list.filter((el, i) => list.indexOf(el) === i && el.matches('section, .stage-section'));
  };

  const goToSlideIndex = (targetIdx, targetEl) => {
    const slides = getAllSlides();
    const idx =
      typeof targetIdx === 'number' && targetIdx >= 0
        ? targetIdx
        : slides.indexOf(targetEl);

    if (idx === -1 || !slides[idx]) return;
    const dest = slides[idx];

    // Prefer matching right-side dot / nav control if present
    const dots = Array.from(
      document.querySelectorAll('.side-dots button, .side-dots a, .dot-nav button, .dot-nav a, [class*="dot"] button, [class*="dot"] a')
    );
    if (dots[idx] && typeof dots[idx].click === 'function' && !dots[idx].closest('header, nav')) {
      dots[idx].dataset.fromTopNav = '1';
      dots[idx].click();
      delete dots[idx].dataset.fromTopNav;
      return;
    }

    // Fallback: toggle active class + smooth scroll container/window
    slides.forEach((s, i) => s.classList.toggle('is-active', i === idx));
    dest.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  document.addEventListener(
    'click',
    (e) => {
      const link = e.target.closest('header a, header button, .top-nav a, .top-nav button, nav a, nav button');
      if (!link) return;

      // Ignore clicks we dispatched ourselves to a dot
      if (link.dataset.fromTopNav === '1') return;

      const slides = getAllSlides();
      if (!slides.length) return;

      const rawHref = (link.getAttribute('href') || '').trim();
      const dataSlide = link.getAttribute('data-slide') || link.getAttribute('data-target');
      const labelText = (link.textContent || '').trim();

      let matchedIdx = -1;

      // 1. Check numeric prefix like "09 Trải Nghiệm" or "10 Liên Hệ"
      const numMatch = labelText.match(/^\s*0?([1-9]|10)\b/);
      if (numMatch) {
        matchedIdx = parseInt(numMatch[1], 10) - 1;
      }

      // 2. Check data-slide attribute (1-based or 0-based)
      if (matchedIdx === -1 && dataSlide !== null) {
        const parsed = parseInt(dataSlide, 10);
        if (!Number.isNaN(parsed)) {
          matchedIdx = slides[parsed] ? parsed : slides[parsed - 1] ? parsed - 1 : -1;
        }
      }

      // 3. Check href="#..."
      if (matchedIdx === -1 && rawHref.startsWith('#') && rawHref.length > 1) {
        const cleanId = decodeURIComponent(rawHref.slice(1)).trim();
        const byId =
          document.getElementById(cleanId) ||
          document.getElementById(cleanId.replace(/\s+/g, '-')) ||
          document.getElementById(cleanId.replace(/\s+/g, '_'));
        if (byId) {
          matchedIdx = slides.indexOf(byId);
        }
      }

      if (matchedIdx >= 0 && matchedIdx < slides.length) {
        e.preventDefault();
        e.stopImmediatePropagation();
        goToSlideIndex(matchedIdx, slides[matchedIdx]);
      }
    },
    true
  );
})();

(() => {
  const VIDEO_SELECTOR = ".slide-05 .s05-bg-video, .slide-08 .s08-video";
  const ACTIVE_PARENT_SELECTOR = ".s05-scene.is-current, .s08-media-item.is-current";
  const SECTION_SELECTOR = "#sec-05, #sec-08, .slide-05, .slide-08";

  const activeSections = new Set();

  function safePlay(video) {
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    if (video.preload === "none" || video.preload === "metadata") {
      video.preload = "auto";
    }
    const p = video.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {});
    }
  }

  function safePause(video, reset = false) {
    if (!video) return;
    video.pause();
    if (reset) {
      try {
        video.currentTime = 0;
      } catch (_) {}
    }
  }

  function syncDisplayVideos() {
    const allVideos = document.querySelectorAll(VIDEO_SELECTOR);

    allVideos.forEach((video) => {
      const section = video.closest(SECTION_SELECTOR);
      const isInActiveSection = section ? activeSections.has(section) : false;
      const isCurrentItem = Boolean(video.closest(ACTIVE_PARENT_SELECTOR));

      if (isInActiveSection && isCurrentItem) {
        safePlay(video);
      } else {
        safePause(video, false);
      }
    });
  }

  // 1. Trigger automatically when entering Slide 05 or Slide 08
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
          activeSections.add(entry.target);
        } else {
          activeSections.delete(entry.target);
        }
      });
      syncDisplayVideos();
    },
    { threshold: [0, 0.35, 0.65] }
  );

  document.querySelectorAll(SECTION_SELECTOR).forEach((sec) => {
    sectionObserver.observe(sec);
  });

  // 2. Re-sync when JS toggles .is-current on scenes/items inside 05 or 08
  const stateObserver = new MutationObserver(() => {
    syncDisplayVideos();
  });

  document
    .querySelectorAll(".s05-backdrop-stage, .s08-media-stage")
    .forEach((stage) => {
      stateObserver.observe(stage, {
        attributes: true,
        subtree: true,
        attributeFilter: ["class"],
      });
    });

  // 3. Fallback for hash/nav jumps + first-gesture unlock if browser throttled
  window.addEventListener("hashchange", () => setTimeout(syncDisplayVideos, 80));
  document.addEventListener("DOMContentLoaded", syncDisplayVideos);
  window.addEventListener("pointerdown", syncDisplayVideos, { passive: true });
})();
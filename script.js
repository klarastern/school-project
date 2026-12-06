// 1. Trigger Gamma-style opening entrance right after page load
window.addEventListener('DOMContentLoaded', () => {
  requestAnimationFrame(() => {
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-ready');
  });
});

// 2. Scroll-triggered reveals for sections below the fold
const revealBlocks = document.querySelectorAll('.reveal-block');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealBlocks.forEach((block) => revealObserver.observe(block));

// 3. Interactive Space Switcher (Where Winds Meet-inspired stage)
const spacesData = {
  bridge: {
    tag: '01 / LANDMARK',
    title: 'Japanese Covered Bridge',
    desc: 'Spanning the small canal between historic merchant quarters, Chùa Cầu pairs carved timber arches with quiet sanctuary details.',
    visual: 'Chùa Cầu — Covered Bridge & Shrine'
  },
  streets: {
    tag: '02 / HERITAGE',
    title: 'Mustard-Ochre Ancient Lanes',
    desc: 'Narrow pedestrian streets lined with weathered yellow lime walls, bougainvillea trellises, and centuries-old wooden shophouses.',
    visual: 'Trần Phú & Nguyễn Thái Học Streets'
  },
  river: {
    tag: '03 / NIGHTFALL',
    title: 'Hoài River Lantern Reflections',
    desc: 'At dusk, wooden sampans drift across mirrored water glowing with silk lanterns and paper flower candles.',
    visual: 'Hoài River — Dusk & Floating Lanterns'
  },
  crafts: {
    tag: '04 / ARTISANS',
    title: 'Silk, Lantern & Carpentry Guilds',
    desc: 'Traditional workshops where bamboo frames are wrapped in hand-dyed silk and Kim Bồng carpenters carve intricate motifs.',
    visual: 'Artisan Workshops & Lantern Craft'
  }
};

const tabs = document.querySelectorAll('.space-tab');
const spaceTag = document.getElementById('space-tag');
const spaceTitle = document.getElementById('space-title');
const spaceDesc = document.getElementById('space-desc');
const spaceVisual = document.getElementById('space-visual');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('is-active'));
    tab.classList.add('is-active');

    const key = tab.dataset.space;
    const data = spacesData[key];
    if (!data) return;

    spaceTag.textContent = data.tag;
    spaceTitle.textContent = data.title;
    spaceDesc.textContent = data.desc;
    spaceVisual.innerHTML = `<span class="media-label">${data.visual}</span>`;
  });
});
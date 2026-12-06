const snapContainer = document.getElementById('snap-container');
const sections = document.querySelectorAll('.stage-section');
const dots = document.querySelectorAll('.dot');
const navLinks = document.querySelectorAll('.site-nav a');

// 1. Trigger Gamma-style hero entrance immediately on load
window.addEventListener('DOMContentLoaded', () => {
  requestAnimationFrame(() => {
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-ready');
    sections[0].classList.add('is-active');
  });
});

// 2. Watch which 100vh section occupies the center of the screen (>50%)
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Activate current section (triggers paper-cut side props)
        sections.forEach((sec) => sec.classList.remove('is-active'));
        entry.target.classList.add('is-active');

        // Sync right-side chapter dots & top nav highlight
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
    threshold: 0.55 // Crosses halfway -> locks in this section's props
  }
);

sections.forEach((sec) => sectionObserver.observe(sec));

// 3. Clicking a right-side dot smoothly snaps to that chapter
dots.forEach((dot) => {
  dot.addEventListener('click', () => {
    const targetSection = document.getElementById(dot.dataset.target);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
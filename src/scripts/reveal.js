const supportsViewTimeline = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
const motionAllowed = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

if (!supportsViewTimeline && motionAllowed && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
}

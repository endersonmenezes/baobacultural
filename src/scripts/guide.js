const sections = document.querySelectorAll('.guide-main [data-bg]');
const links = document.querySelectorAll('.guide-index a');
const linksBySection = new Map();

links.forEach((link) => {
  linksBySection.set(link.getAttribute('href').slice(1), link);
});

if ('IntersectionObserver' in window) {
  const themeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      document.body.style.background = entry.target.getAttribute('data-bg');
      document.body.classList.toggle('dark-section', entry.target.getAttribute('data-dark') === 'true');
    });
  }, { rootMargin: '-45% 0px -45% 0px' });

  const indexObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        link.classList.remove('on');
        link.removeAttribute('aria-current');
      });
      const active = linksBySection.get(entry.target.id);
      if (active) {
        active.classList.add('on');
        active.setAttribute('aria-current', 'location');
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });

  sections.forEach((section) => {
    themeObserver.observe(section);
    if (section.id) indexObserver.observe(section);
  });
}

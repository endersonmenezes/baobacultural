const toggle = document.getElementById('menu-toggle');
const navigation = document.getElementById('site-nav');

if (toggle instanceof HTMLButtonElement && navigation instanceof HTMLElement) {
  const mobile = window.matchMedia('(max-width: 760px)');

  const setOpen = (open) => {
    if (!mobile.matches) return;
    toggle.setAttribute('aria-expanded', String(open));
    navigation.hidden = !open;
  };

  const syncLayout = () => {
    if (mobile.matches) {
      toggle.hidden = false;
      setOpen(false);
    } else {
      toggle.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      navigation.hidden = false;
    }
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a') && mobile.matches) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  mobile.addEventListener('change', syncLayout);
  syncLayout();
}

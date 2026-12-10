const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

if (menuBtn && navLinks) {
  const closeMenu = () => {
    navLinks.classList.remove('active');
    menuBtn.setAttribute('aria-expanded', 'false');
  };

  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navLinks.classList.toggle('active');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('active')) {
      if (!menuBtn.contains(e.target) && !navLinks.contains(e.target)) {
        closeMenu();
      }
    }
  });

  window.addEventListener('scroll', () => {
    if (navLinks.classList.contains('active')) {
      closeMenu();
    }
  }, { passive: true });

  const allLinks = navLinks.querySelectorAll('a');
  let tapTimer;

  allLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu();
      allLinks.forEach((el) => el.classList.remove('tapped'));
      link.classList.add('tapped');
      clearTimeout(tapTimer);
      tapTimer = setTimeout(() => link.classList.remove('tapped'), 350);
      link.blur();
    });
    link.addEventListener('touchend', () => {
      setTimeout(() => link.blur(), 50);
    }, { passive: true });
  });
}

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

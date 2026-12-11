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

const themeToggle = document.querySelector('.theme-toggle');
if (themeToggle) {
  const root = document.documentElement;
  const syncLabel = () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    themeToggle.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  };

  syncLabel();

  themeToggle.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    if (isDark) {
      root.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    } else {
      root.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    }
    syncLabel();
    themeToggle.blur();
  });
}

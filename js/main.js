// Theme toggle
const toggle = document.getElementById('themeToggle');
const icon   = toggle.querySelector('.theme-icon');
const stored = localStorage.getItem('theme');

if (stored === 'light') {
  document.documentElement.setAttribute('data-theme', 'light');
  icon.textContent = '☾';
}

toggle.addEventListener('click', () => {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  if (isLight) {
    document.documentElement.removeAttribute('data-theme');
    icon.textContent = '☀︎';
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
    icon.textContent = '☾';
    localStorage.setItem('theme', 'light');
  }
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Nav scroll shadow
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.style.boxShadow = window.scrollY > 10
    ? '0 1px 16px rgba(0,0,0,0.35)'
    : 'none';
}, { passive: true });

// Scroll-triggered fade-in for cards and publications
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.card, .pub').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

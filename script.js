const heroImg = document.querySelector('.hero img');
if (heroImg) {
  if (heroImg.complete) heroImg.classList.add('loaded');
  else heroImg.addEventListener('load', () => heroImg.classList.add('loaded'));
}

const form = document.getElementById('book-form');
const success = document.getElementById('book-success');
const again = document.getElementById('book-again');

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get('name');
  const phone = data.get('phone');
  const cls = data.get('classType');
  const date = data.get('date');
  const time = data.get('time');
  const msg = `Hello Alma Pilates!%0A%0AI'd like to book a session:%0A• Name: ${name}%0A• Phone: ${phone}%0A• Class: ${cls}%0A• Date: ${date}%0A• Time: ${time}`;
  window.open(`https://wa.me/393426019728?text=${msg}`, '_blank');
  form.style.display = 'none';
  success.style.display = 'flex';
});

again?.addEventListener('click', () => {
  success.style.display = 'none';
  form.style.display = 'block';
  form.reset();
});

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Sticky nav: add a solid background once the page scrolls past the hero
const navWrap = document.querySelector('.nav-wrap');
if (navWrap) {
  const onScroll = () => {
    navWrap.classList.toggle('scrolled', window.scrollY > 60);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// Hero image: cross-fade in once it's actually decoded, instead of relying on
// a class that may never get added if this script fails to run at all.
document.querySelectorAll('.hero img').forEach((img) => {
  if (img.complete) return;
  img.classList.add('loading');
  img.addEventListener('load', () => {
    img.classList.remove('loading');
    img.classList.add('loaded');
  });
});

// Scroll-reveal: fade/slide elements in the first time they enter the viewport
const revealTargets = document.querySelectorAll('[data-reveal], [data-reveal-group]');
if (revealTargets.length && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );
  revealTargets.forEach((el) => observer.observe(el));
} else {
  // No IntersectionObserver support: show everything immediately rather than
  // leaving content permanently invisible.
  revealTargets.forEach((el) => el.classList.add('is-visible'));
}

// Animate the stat numbers counting up once they're visible
document.querySelectorAll('.stat .n').forEach((el) => {
  const raw = el.textContent.trim();
  const match = raw.match(/^(\d+)(.*)$/);
  if (!match) return;
  const target = parseInt(match[1], 10);
  const suffix = match[2];
  const run = () => {
    const duration = 1200;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          run();
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    io.observe(el);
  } else {
    run();
  }
});

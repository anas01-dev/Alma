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

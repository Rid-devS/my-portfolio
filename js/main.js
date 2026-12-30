document.documentElement.classList.add('js');
const menu = document.getElementById('menu'), nav = document.getElementById('nav');
function setMenu(open){ nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); }
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
document.getElementById('year').textContent = new Date().getFullYear();

// Contact form: builds an email draft (no server needed)
const form = document.getElementById('inquiry');
if (form) form.hidden = false; // the form is only on contact.html
form?.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(form);
  const subject = encodeURIComponent(`Project inquiry: ${d.get('service')}`);
  const body = encodeURIComponent(`${d.get('message')}\n\nFrom: ${d.get('name')}`);
  location.href = `mailto:iverson02pagco@gmail.com?subject=${subject}&body=${body}`;
});

// Single card sample viewer
document.querySelectorAll('.viewer').forEach(viewer => {
  const items = viewer.querySelectorAll('.slide-item');
  const count = viewer.querySelector('.count');
  let current = 0, startX = 0;
  function show(i) {
    current = (i + items.length) % items.length;
    items.forEach((item, n) => item.classList.toggle('active', n === current));
    count.textContent = `${current + 1} / ${items.length}`;
  }
  viewer.querySelector('.prev').addEventListener('click', () => show(current - 1));
  viewer.querySelector('.next').addEventListener('click', () => show(current + 1));
  viewer.addEventListener('touchstart', e => startX = e.touches[0].clientX, { passive: true });
  viewer.addEventListener('touchend', e => {
    const move = e.changedTouches[0].clientX - startX;
    if (Math.abs(move) > 50) show(current + (move < 0 ? 1 : -1));
  });
  show(0);
});

// Keyboard arrows for the viewer
document.addEventListener('keydown', e => {
  if (e.target.closest('input, textarea, select')) return;
  if (e.key === 'ArrowLeft') document.querySelector('.viewer .prev')?.click();
  if (e.key === 'ArrowRight') document.querySelector('.viewer .next')?.click();
});
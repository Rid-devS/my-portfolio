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

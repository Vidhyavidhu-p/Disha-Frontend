// ===== Mobile menu =====
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuBtn.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
}
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// ===== Header shadow, back-to-top button =====
const header = document.getElementById('header');
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
  toTop.classList.toggle('show', window.scrollY > 600);
});
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== Highlight active nav link =====
const links = [...nav.querySelectorAll('a:not(.btn)')];
const sections = links.map(a => document.querySelector(a.getAttribute('href')));
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => s && navObserver.observe(s));

// ===== Reveal sections on scroll (cards and people) =====
const revealObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.card, .person, .photo').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// ===== Pre-select topic from Get Involved buttons =====
document.querySelectorAll('[data-topic]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.getElementById('topic').value = btn.dataset.topic;
  });
});

// ===== Contact form: validates, then opens WhatsApp with the message ready =====
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  form.name.classList.toggle('invalid', !name);
  form.email.classList.toggle('invalid', !emailOk);
  form.message.classList.toggle('invalid', !message);

  if (!name || !emailOk || !message) {
    note.textContent = 'Please fill in your name, a valid email, and a message.';
    note.className = 'form-note error';
    return;
  }

  // Build the WhatsApp message and open WhatsApp (country code 91 + number)
  const text = 'Hello DISHA Foundation,\n\n'
    + 'Name: ' + name + '\n'
    + 'Email: ' + email + '\n'
    + 'Interested in: ' + form.topic.value + '\n\n'
    + 'Message: ' + message;
  const url = 'https://wa.me/919535053416?text=' + encodeURIComponent(text);
  window.open(url, '_blank', 'noopener');
  note.textContent = 'Opening WhatsApp. Press send there to deliver your message.';
  note.className = 'form-note';
  form.reset();
});

// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();
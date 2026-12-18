// Hand to Hand Ceylon — interactions

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Sticky nav shadow
const nav = document.getElementById('nav');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 10), { passive: true });

// Mobile menu
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
toggle.addEventListener('click', () => {
  toggle.classList.toggle('open');
  links.classList.toggle('open');
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  toggle.classList.remove('open');
  links.classList.remove('open');
}));

// Count-up numbers
const fmt = n => n.toLocaleString('en-LK');
function countUp(el) {
  const target = +el.dataset.count;
  const suffix = el.dataset.suffix || '';
  const lkr = el.dataset.format === 'lkr';
  const dur = 1800;
  const start = performance.now();
  const step = now => {
    const p = Math.min((now - start) / dur, 1);
    const v = Math.round(target * (1 - Math.pow(1 - p, 3)));
    el.textContent = (lkr ? fmt(v) + '.00' : fmt(v)) + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// Reveal on scroll (+ triggers progress bars and counters inside)
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in-view');
    e.target.querySelectorAll('[data-count]').forEach(el => {
      if (!el.dataset.done) { el.dataset.done = 1; countUp(el); }
    });
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Active nav link by section
const sections = [...document.querySelectorAll('main section[id]')];
const navIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.querySelectorAll('a').forEach(a =>
      a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => navIO.observe(s));

// Campaign slider buttons
const track = document.getElementById('campaignTrack');
document.querySelectorAll('.slider-btns .circle-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = track.querySelector('.campaign');
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({ left: +btn.dataset.dir * (card.offsetWidth + gap), behavior: 'smooth' });
  });
});

// Testimonials rotator
const quotes = [
  { text: '“When the floods took our home, Hand to Hand Ceylon was there within two days with food, clothes and school books for my children. We will never forget it.”', name: 'Kumari Perera', role: 'Mother of three, Ratnapura' },
  { text: '“I give a small amount every month, and every few weeks I get photos of the school they are building. It feels like I am right there helping.”', name: 'Dilan Fernando', role: 'Monthly donor, Colombo' },
  { text: '“Volunteering with this team showed me how much a few kind hands can do. The transparency is why I tell all my friends to give here.”', name: 'Ayesha Rahman', role: 'Volunteer, Kandy' },
];
const qText = document.getElementById('quoteText');
const qName = document.getElementById('quoteName');
const qRole = document.getElementById('quoteRole');
const qDots = document.getElementById('quoteDots');
let qi = 0, qTimer;
quotes.forEach((_, i) => {
  const b = document.createElement('button');
  b.setAttribute('aria-label', 'Show testimonial ' + (i + 1));
  b.addEventListener('click', () => { showQuote(i); restart(); });
  qDots.appendChild(b);
});
function showQuote(i) {
  qi = i;
  qText.style.opacity = 0;
  setTimeout(() => {
    qText.textContent = quotes[i].text;
    qName.textContent = quotes[i].name;
    qRole.textContent = quotes[i].role;
    qText.style.opacity = 1;
  }, 300);
  [...qDots.children].forEach((d, j) => d.classList.toggle('active', j === i));
}
function restart() {
  clearInterval(qTimer);
  qTimer = setInterval(() => showQuote((qi + 1) % quotes.length), 6000);
}
showQuote(0);
restart();

// Donation amount picker
const amountLabel = document.getElementById('amountLabel');
document.querySelectorAll('#amounts button').forEach(b => {
  b.addEventListener('click', () => {
    document.querySelectorAll('#amounts button').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    amountLabel.textContent = b.textContent;
  });
});

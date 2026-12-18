// Hand to Hand Ceylon — v2 interactions

document.getElementById('year').textContent = new Date().getFullYear();

// Nav background on scroll
const nav = document.getElementById('nav');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 10), { passive: true });

// Mobile menu
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
toggle.addEventListener('click', () => { toggle.classList.toggle('open'); links.classList.toggle('open'); });
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  toggle.classList.remove('open'); links.classList.remove('open');
}));

// Count-up
function countUp(el) {
  const target = +el.dataset.count, suffix = el.dataset.suffix || '';
  const start = performance.now(), dur = 1700;
  const step = now => {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString('en-LK') + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in-view');
    setTimeout(() => e.target.style.transitionDelay = '', 1500);
    e.target.querySelectorAll('[data-count]').forEach(el => {
      if (!el.dataset.done) { el.dataset.done = 1; countUp(el); }
    });
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Active nav link
const navIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => navIO.observe(s));

// Causes slider
const track = document.getElementById('causeTrack');
document.querySelectorAll('.arrows .round').forEach(btn => btn.addEventListener('click', () => {
  const card = track.querySelector('.cause');
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
  track.scrollBy({ left: +btn.dataset.dir * (card.offsetWidth + gap), behavior: 'smooth' });
}));

// Testimonials
const quotes = [
  { text: '“When the floods took our home, Hand to Hand Ceylon was there within two days with food, clothes and school books for my children.”', name: 'Kumari Perera', role: 'Mother of three, Ratnapura' },
  { text: '“I give a little every month and get photos of the school being rebuilt. It feels like I am right there helping.”', name: 'Dilan Fernando', role: 'Monthly donor, Colombo' },
  { text: '“Volunteering here showed me how much a few kind hands can do. The transparency is why I tell everyone to give.”', name: 'Ayesha Rahman', role: 'Volunteer, Kandy' },
];
const qText = document.getElementById('quoteText');
const qName = document.getElementById('quoteName');
const qRole = document.getElementById('quoteRole');
const qDots = document.getElementById('quoteDots');
let qi = 0, timer;
quotes.forEach((_, i) => {
  const b = document.createElement('button');
  b.setAttribute('aria-label', 'Testimonial ' + (i + 1));
  b.onclick = () => { show(i); restart(); };
  qDots.appendChild(b);
});
function show(i, instant) {
  qi = i;
  const apply = () => {
    qText.textContent = quotes[i].text; qName.textContent = quotes[i].name; qRole.textContent = quotes[i].role;
    qText.style.opacity = 1;
  };
  [...qDots.children].forEach((d, j) => d.classList.toggle('active', j === i));
  if (instant) return apply();
  qText.style.opacity = 0; setTimeout(apply, 300);
}
function restart() { clearInterval(timer); timer = setInterval(() => show((qi + 1) % quotes.length), 6000); }
show(0, true); restart();

// Donation amount picker
const label = document.getElementById('amountLabel');
const monthly = document.getElementById('monthly');
const amtBtns = document.querySelectorAll('#amounts button');
const updateLabel = () => {
  const a = document.querySelector('#amounts button.active').textContent;
  label.textContent = a + (monthly.checked ? ' / month' : '');
};
amtBtns.forEach(b => b.addEventListener('click', () => {
  amtBtns.forEach(x => x.classList.remove('active')); b.classList.add('active'); updateLabel();
}));
monthly.addEventListener('change', updateLabel);

/* =========================================================
   ANIMATIONS
   ========================================================= */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;

// Loader → start hero animations
const finishLoad = () => document.body.classList.add('loaded');
addEventListener('load', () => setTimeout(finishLoad, 300));
setTimeout(finishLoad, 2200); // don't wait forever for slow images

// Stagger reveals that share a parent
document.querySelectorAll('.reveal').forEach(el => {
  const sibs = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
  const i = sibs.indexOf(el);
  if (i > 0) el.style.transitionDelay = Math.min(i * 0.1, 0.5) + 's';
});

// Marquee: duplicate content for a seamless loop
const mq = document.querySelector('.marquee__track');
mq.innerHTML += mq.innerHTML;

// Scroll progress + image parallax
const progress = document.getElementById('progress');
const phs = [...document.querySelectorAll('.ph')];
let ticking = false;
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  if (!reduce) {
    phs.forEach(ph => {
      const r = ph.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const center = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; // -1..1
      ph.style.setProperty('--py', (center * -22).toFixed(1) + 'px');
    });
  }
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

if (!reduce && fine) {
  // Hero mouse parallax
  const hero = document.querySelector('.hero');
  const bento = document.querySelector('.bento');
  hero.addEventListener('mousemove', e => {
    const x = (e.clientX / innerWidth - .5) * 2, y = (e.clientY / innerHeight - .5) * 2;
    bento.style.translate = `${x * -14}px ${y * -10}px`;
  });
  hero.addEventListener('mouseleave', () => bento.style.translate = '0 0');

  // 3D tilt on cards
  document.querySelectorAll('.cause, .journey, .quote').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${y * -8}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => card.style.transform = '');
  });

  // Magnetic buttons
  document.querySelectorAll('.cta-btn, .round').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      btn.style.translate = `${(e.clientX - r.left - r.width / 2) * .25}px ${(e.clientY - r.top - r.height / 2) * .35}px`;
    });
    btn.addEventListener('mouseleave', () => btn.style.translate = '0 0');
  });
}

// Orange burst when giving
function burst(x, y, n = 10) {
  if (reduce) return;
  for (let i = 0; i < n; i++) {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.classList.add('burst');
    s.innerHTML = '<use href="#orange"/>';
    s.style.left = x - 10 + 'px'; s.style.top = y - 10 + 'px';
    document.body.appendChild(s);
    const a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 90;
    const dx = Math.cos(a) * d, dy = Math.sin(a) * d - 60;
    const size = .6 + Math.random() * .8, rot = (Math.random() - .5) * 720;
    s.animate([
      { transform: `translate(0,0) scale(${size}) rotate(0deg)`, opacity: 1 },
      { transform: `translate(${dx}px,${dy}px) scale(${size}) rotate(${rot / 2}deg)`, opacity: 1, offset: .5 },
      { transform: `translate(${dx * 1.3}px,${dy + 160}px) scale(${size * .8}) rotate(${rot}deg)`, opacity: 0 },
    ], { duration: 1100 + Math.random() * 400, easing: 'cubic-bezier(.2,.6,.4,1)' }).onfinish = () => s.remove();
  }
}
document.querySelectorAll('.cta-btn, .price-pill, #amounts button').forEach(el =>
  el.addEventListener('click', e => burst(e.clientX, e.clientY, el.closest('#amounts') ? 6 : 12)));

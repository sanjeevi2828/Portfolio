document.documentElement.classList.add('js');
const header = document.querySelector('.nav');
const menu = document.getElementById('menu');
const toggle = document.querySelector('.toggle');

function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
  toggle.textContent = open ? 'Close' : 'Menu';
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); toggle.focus(); }
});

addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 10), { passive: true });

// Underline the link for the section on screen
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  const link = menu.querySelector(`a[href="#${entry.target.id}"]`);
  if (!link) return;
  if (entry.isIntersecting) link.setAttribute('aria-current', 'location');
  else link.removeAttribute('aria-current');
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('section[id]').forEach(s => observer.observe(s));

// Build the gallery from projects.js
document.getElementById('gallery').innerHTML = PROJECTS.map((p, i) => `
  <article class="project ${p.layout}">
    <div class="shot n${p.images.length}">${p.images.map((src, n) =>
      `<img src="${src}" alt="${p.title}, artwork ${n + 1}" loading="lazy">`).join('')}</div>
    <div class="info">
      <p class="tag">${String(i + 1).padStart(2, '0')} / ${p.category} / ${p.year}</p>
      <h3>${p.title}</h3>
      <p>${p.text}</p>
      ${p.caseStudy ? `<a href="#case" aria-label="View case study: ${p.title}">View Case Study →</a>` : ''}
    </div>
  </article>`).join('');

const reveal = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('seen'); reveal.unobserve(e.target); }
}), { threshold: 0.1 });
document.querySelectorAll('.project').forEach(el => { el.classList.add('wait'); reveal.observe(el); });

document.getElementById('social').innerHTML = SOCIAL.map(s =>
  `<a href="${s.url}" target="_blank" rel="noopener">${s.name}</a>`).join(' · ');

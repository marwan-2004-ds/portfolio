const buttons = document.querySelectorAll('.filters button');
const cards = document.querySelectorAll('.card');
buttons.forEach(button => button.addEventListener('click', () => {
  buttons.forEach(b => b.classList.toggle('on', b === button));
  cards.forEach(card => card.hidden = button.dataset.f !== 'all' && card.dataset.cat !== button.dataset.f);
}));

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// fade sections in while scrolling
if (!calm && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const seen = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); seen.unobserve(e.target); }
  }), { threshold: 0.08 });
  document.querySelectorAll('.group, .card, .stats div, .timeline li').forEach(el => { el.classList.add('reveal'); seen.observe(el); });
}

// typing effect for the title
const role = document.getElementById('role');
const roles = ['AI & Data Developer', 'Machine Learning Enthusiast', 'Data Analyst', 'Backend & API Developer'];
if (!calm) {
  let r = 0, n = roles[0].length, step = -1;
  const type = () => {
    n += step;
    role.textContent = roles[r].slice(0, n) || ' ';
    let wait = step > 0 ? 80 : 40;
    if (step < 0 && n <= 0) { r = (r + 1) % roles.length; step = 1; }
    else if (step > 0 && n >= roles[r].length) { step = -1; wait = 1800; }
    setTimeout(type, wait);
  };
  setTimeout(type, 1800);
}

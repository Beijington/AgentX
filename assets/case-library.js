const menu = document.getElementById('mobile-menu');
const links = document.getElementById('nav-links');
menu.setAttribute('aria-controls', links.id);
menu.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});

const filters = document.querySelector('.case-filters');
const buttons = [...filters.querySelectorAll('button')];
const cards = [...document.querySelectorAll('.proof-card[data-industry]')];
const count = document.querySelector('.case-count');

function showCases(filter) {
  for (const card of cards) {
    card.hidden = filter !== 'all' && card.dataset.industry !== filter;
  }
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  }
  count.textContent = `显示 ${cards.filter((card) => !card.hidden).length} 个案例`;
}

for (const button of buttons) {
  button.addEventListener('click', () => showCases(button.dataset.filter));
}
filters.hidden = false;
showCases('all');

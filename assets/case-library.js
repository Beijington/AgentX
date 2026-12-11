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

if (document.querySelector('.case-filters')) {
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
}

const demo = document.querySelector('.case-demo');
if (demo) {
  const video = demo.querySelector('video');
  const duration = demo.querySelector('[data-video-duration]');
  function showDuration() {
    if (!Number.isFinite(video.duration)) return;
    const totalSeconds = Math.round(video.duration);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = String(totalSeconds % 60).padStart(2, '0');
    duration.textContent = `影片长度｜${minutes}:${seconds}`;
  }
  video.addEventListener('loadedmetadata', showDuration);
  video.addEventListener('error', () => { duration.textContent = '影片暂不可用'; });
  showDuration();
  if (demo.hasAttribute('data-workflow-demo')) {
    const stages = Object.values(videoStages);
    const label = demo.querySelector('[data-workflow-stage]');
    let current = 0;

    function loadStage() {
      const stage = stages[current];
      label.textContent = stage.label;
      duration.textContent = '影片长度｜读取中';
      video.src = stage.src;
    }

    video.addEventListener('ended', () => {
      current = (current + 1) % stages.length;
      loadStage();
    });
    loadStage();
  }
}

const buttons = document.querySelectorAll('[data-filter]');
const papers = document.querySelectorAll('[data-topic]');
buttons.forEach(button => button.addEventListener('click', () => {
  const topic = button.dataset.filter;
  buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  let count = 0;
  papers.forEach(paper => {
    paper.hidden = topic !== 'all' && paper.dataset.topic !== topic;
    if (!paper.hidden) count++;
  });
  document.querySelector('.filter-status').textContent = `${count} working ${count === 1 ? 'paper' : 'papers'} shown`;
}));

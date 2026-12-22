/* HYBRID · Group directory filters */
(() => {
  const filters = document.querySelectorAll('.group-filter');
  const cards = document.querySelectorAll('.group-card');
  if (!filters.length || !cards.length) return;

  filters.forEach(button => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter;
      filters.forEach(item => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      cards.forEach(card => {
        const visible = selected === 'all' || card.dataset.kind === selected;
        card.classList.toggle('is-filtered-out', !visible);
      });
    });
  });
})();

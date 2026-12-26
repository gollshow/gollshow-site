/**
 * The film page's format words (All / Feature / Short / …): shows one format, and gives the
 * large place at the top to the first film left. Only on the page once there are enough films.
 */
const grid = document.querySelector<HTMLElement>('[data-films]');
const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-pick] button')];

if (grid && buttons.length) {
  const films = [...grid.querySelectorAll<HTMLElement>('.film')];
  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      const f = b.dataset.format;
      buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      let first = true;
      for (const el of films) {
        el.hidden = !!f && el.dataset.format !== f;
        const lead = !el.hidden && first;
        if (lead) first = false;
        el.classList.toggle('is-lead', lead);
        const img = el.querySelector('img');
        if (img) img.sizes = (lead ? grid.dataset.leadSizes : grid.dataset.tileSizes) || '';
      }
    }),
  );
}

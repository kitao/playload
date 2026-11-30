export const ARCADE_PAGE_SIZE = 30;

export function arcadePages(cards) {
  const count = Math.max(1, Math.ceil(cards.length / ARCADE_PAGE_SIZE));
  return Array.from({ length: count }, (_, index) => {
    const offset = index * ARCADE_PAGE_SIZE;
    const end = Math.min(cards.length, offset + ARCADE_PAGE_SIZE);
    return {
      number: index + 1,
      start: cards.length ? offset + 1 : 0,
      end,
      path: index === 0 ? 'arcade/' : `arcade/page/${index + 1}/`,
      cards: cards.slice(offset, end),
    };
  });
}

export function arcadeNavigation(pages, current) {
  if (pages.length < 2) return '';
  const link = (page, label, attributes = '') =>
    `<a href="/playload/${page.path}" ${attributes}>${label}</a>`;
  const previous =
    current > 0
      ? link(pages[current - 1], '‹', 'rel="prev" aria-label="Previous page"')
      : '<span aria-disabled="true" aria-hidden="true">‹</span>';
  const next =
    current < pages.length - 1
      ? link(pages[current + 1], '›', 'rel="next" aria-label="Next page"')
      : '<span aria-disabled="true" aria-hidden="true">›</span>';
  const ranges = pages
    .map((page, index) => {
      const label = page.start === page.end ? String(page.start) : `${page.start}–${page.end}`;
      return index === current
        ? `<span aria-current="page">${label}</span>`
        : link(page, label, `aria-label="${label}, page ${page.number}"`);
    })
    .join('');
  return `${previous}<div class="arcade-page-ranges">${ranges}</div>${next}`;
}

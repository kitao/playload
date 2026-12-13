export const ARCADE_PAGE_SIZE = 30;

export function arcadePages(cards) {
  const total = cards.length;
  const count = Math.max(1, Math.ceil(total / ARCADE_PAGE_SIZE));
  return Array.from({ length: count }, (_, index) => {
    const offset = index * ARCADE_PAGE_SIZE;
    const endOffset = Math.min(total, offset + ARCADE_PAGE_SIZE);
    return {
      number: index + 1,
      start: total - offset,
      end: total ? total - endOffset + 1 : 0,
      path: index === 0 ? 'arcade/' : `arcade/page/${index + 1}/`,
      cards: cards.slice(offset, endOffset),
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

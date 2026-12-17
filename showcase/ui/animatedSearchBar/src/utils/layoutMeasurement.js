/**
 * Measure the search bar portal center and target card slots from the hidden grid.
 * @param {HTMLElement | null} searchBarEl
 * @param {HTMLElement | null} ghostGridEl
 */
export function measureSearchResultsLayout(searchBarEl, ghostGridEl) {
  if (!ghostGridEl || !searchBarEl) {
    return null;
  }

  const barRect = searchBarEl.getBoundingClientRect();
  const portalCenter = {
    x: barRect.left + barRect.width / 2,
    y: barRect.top + barRect.height / 2,
  };

  const cardElements = ghostGridEl.querySelectorAll('[data-card]');
  const cardTargets = [];

  cardElements.forEach((cardEl) => {
    const rect = cardEl.getBoundingClientRect();
    cardTargets.push({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      w: rect.width,
      h: rect.height,
    });
  });

  return { portalCenter, cardTargets };
}

/**
 * Compute macOS Dock magnification scale factor relative to the hovered item index.
 * @param {number | null} hoveredIndex
 * @param {number} itemIndex
 */
export function getDockIconScale(hoveredIndex, itemIndex) {
  if (hoveredIndex === null) {
    return 1;
  }

  const distance = Math.abs(hoveredIndex - itemIndex);
  if (distance === 0) return 1.25;
  if (distance === 1) return 1.12;
  if (distance === 2) return 1.04;
  return 1;
}

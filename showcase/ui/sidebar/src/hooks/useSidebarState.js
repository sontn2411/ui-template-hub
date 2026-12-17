import { useState } from 'react';

/**
 * Manages sidebar expansion, active navigation item, and dock hover state.
 */
export function useSidebarState() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const toggleExpand = () => setIsExpanded((prev) => !prev);
  const selectItem = (id) => setActiveId(id);
  const hoverItem = (index) => setHoveredIndex(index);
  const clearHover = () => setHoveredIndex(null);

  return {
    isExpanded,
    activeId,
    hoveredIndex,
    toggleExpand,
    selectItem,
    hoverItem,
    clearHover,
  };
}

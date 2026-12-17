import { Fragment } from 'react';
import { motion } from 'framer-motion';
import { SIDEBAR_SECTIONS } from '../data/sidebarMenu';
import { useSidebarState } from '../hooks/useSidebarState';
import { SidebarBrand } from './SidebarBrand';
import { SidebarNavSection } from './SidebarNavSection';
import { SidebarProfile } from './SidebarProfile';

export function Sidebar() {
  const {
    isExpanded,
    activeId,
    hoveredIndex,
    toggleExpand,
    selectItem,
    hoverItem,
    clearHover,
  } = useSidebarState();

  const dividerAnimate = { width: isExpanded ? 200 : 46 };
  const dividerTransition = { type: 'spring', stiffness: 380, damping: 32 };

  return (
    <motion.aside
      className={`sidebar-container ${isExpanded ? 'expanded' : 'collapsed'}`}
      animate={{ width: isExpanded ? 240 : 74 }}
      transition={{ type: 'spring', stiffness: 380, damping: 32, mass: 0.8 }}
      aria-label="Main Navigation"
      onMouseLeave={clearHover}
    >
      <div className="sidebar-traffic-lights">
        <span className="dot dot-red" />
        <span className="dot dot-yellow" />
        <span className="dot dot-green" />
      </div>

      <SidebarBrand isExpanded={isExpanded} onToggleExpand={toggleExpand} />

      <motion.div
        className="sidebar-divider"
        animate={dividerAnimate}
        transition={dividerTransition}
      />

      <SidebarProfile isExpanded={isExpanded} />

      <motion.div
        className="sidebar-divider"
        animate={dividerAnimate}
        transition={dividerTransition}
      />

      {SIDEBAR_SECTIONS.map((section, index) => (
        <Fragment key={section.title}>
          <SidebarNavSection
            section={section}
            isExpanded={isExpanded}
            activeId={activeId}
            hoveredIndex={hoveredIndex}
            onSelectItem={selectItem}
            onHoverItem={hoverItem}
          />
          {index < SIDEBAR_SECTIONS.length - 1 && (
            <motion.div
              className="sidebar-divider"
              animate={dividerAnimate}
              transition={dividerTransition}
            />
          )}
        </Fragment>
      ))}
    </motion.aside>
  );
}

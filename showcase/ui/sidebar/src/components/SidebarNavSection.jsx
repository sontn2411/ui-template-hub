import { motion } from 'framer-motion';
import { getDockIconScale } from '../utils/dockScale';
import { SidebarMenuIcon } from './icons/SidebarIcons';
import { SidebarSearch } from './SidebarSearch';

export function SidebarNavSection({
  section,
  isExpanded,
  activeId,
  hoveredIndex,
  onSelectItem,
  onHoverItem,
}) {
  return (
    <div className="sidebar-section">
      {section.hasSearch && <SidebarSearch isExpanded={isExpanded} />}
      <span className="sidebar-section-title">{section.title}</span>
      <nav className="sidebar-nav-list">
        {section.items.map((item) => {
          const isActive = activeId === item.id;
          const scale = getDockIconScale(hoveredIndex, item.index);

          return (
            <button
              key={item.id}
              type="button"
              className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => onSelectItem(item.id)}
              onMouseEnter={() => onHoverItem(item.index)}
              aria-label={item.label}
              data-tooltip={isExpanded ? undefined : item.label}
            >
              <div className="sidebar-nav-icon-slot">
                <motion.div
                  className="sidebar-dock-icon-wrapper"
                  animate={{ scale }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                >
                  <SidebarMenuIcon iconKey={item.iconKey} />
                </motion.div>
              </div>
              {isExpanded && <span className="sidebar-nav-label">{item.label}</span>}
              {isExpanded && item.badge && (
                <span className="sidebar-item-badge">{item.badge}</span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

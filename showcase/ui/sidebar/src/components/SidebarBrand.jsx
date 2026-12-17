import { AnimatePresence, motion } from 'framer-motion';
import { BellIcon, ExpandChevronIcon } from './icons/SidebarIcons';

export function SidebarBrand({ isExpanded, onToggleExpand }) {
  return (
    <div className="sidebar-brand-wrapper">
      <AnimatePresence mode="wait">
        {isExpanded ? (
          <motion.div
            key="expanded-brand"
            className="sidebar-brand-expanded"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.2 }}
          >
            <span className="sidebar-expanded-title">SideBar UI</span>
            <div className="sidebar-bell-btn" title="4 notifications">
              <BellIcon />
              <span className="sidebar-bell-badge">4</span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="collapsed-brand"
            className="sidebar-brand-collapsed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <div className="sidebar-brand-logo">S</div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        className={`sidebar-expand-btn ${isExpanded ? 'is-expanded' : ''}`}
        onClick={onToggleExpand}
        aria-label={isExpanded ? 'Collapse sidebar' : 'Expand sidebar'}
      >
        <ExpandChevronIcon isExpanded={isExpanded} />
        {isExpanded && <span className="sidebar-collapse-pill">Collapse</span>}
      </button>
    </div>
  );
}

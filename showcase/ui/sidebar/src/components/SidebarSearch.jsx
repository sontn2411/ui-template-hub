import { AnimatePresence, motion } from 'framer-motion';

export function SidebarSearch({ isExpanded }) {
  return (
    <div className="sidebar-search-row">
      <div className="sidebar-menu-lozenge">
        <span className="sidebar-lozenge-dot" />
      </div>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            className="sidebar-search-box"
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: '100%' }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.2 }}
          >
            <input type="text" placeholder="SEARCH..." className="sidebar-search-input" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

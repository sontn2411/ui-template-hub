import { AnimatePresence, motion } from 'framer-motion';
import { ProfileChevronIcon, SwitchAccountIcon } from './icons/SidebarIcons';

export function SidebarProfile({ isExpanded }) {
  return (
    <div className="sidebar-profile-section">
      <div className="sidebar-profile-card" title="Dorian">
        <div className="sidebar-avatar-wrapper">
          <img src="/previews/sidebar/avatar.png" alt="Dorian" className="sidebar-avatar-img" />
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              className="sidebar-profile-details"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.2 }}
            >
              <div className="sidebar-profile-name">Dorian</div>
              <div className="sidebar-profile-switch">
                <SwitchAccountIcon />
                <span>Switch account</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {isExpanded && <ProfileChevronIcon />}
      </div>
    </div>
  );
}

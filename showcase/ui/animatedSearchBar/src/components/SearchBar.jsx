import { AnimatePresence, motion } from 'framer-motion';
import { LoaderCircle, Search } from 'lucide-react';

export function SearchBar({
  searchBarRef,
  inputRef,
  isExpanded,
  isSearching,
  query,
  onExpand,
  onQueryChange,
  onKeyDown,
  onBlur,
}) {
  return (
    <motion.div
      ref={searchBarRef}
      layout
      style={{
        position: 'relative',
        zIndex: 50,
        borderRadius: 32,
        boxShadow: isSearching
          ? '0 20px 40px rgba(255, 127, 80, 0.15), 0 0 40px rgba(255, 127, 80, 0.1)'
          : '0 0 0 1px rgba(0,0,0,0.04), 0 12px 30px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,1)',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        transition: 'box-shadow 0.4s ease',
      }}
      initial={{ width: 64, height: 64 }}
      animate={{ width: isExpanded ? 500 : 64, height: 64 }}
      transition={
        isExpanded
          ? { type: 'spring', stiffness: 150, damping: 10, mass: 1 }
          : { type: 'tween', duration: 0.3, ease: 'easeOut' }
      }
      onClick={onExpand}
    >
      <AnimatePresence>
        {isSearching && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              position: 'absolute',
              top: '-50%',
              left: '-50%',
              right: '-50%',
              bottom: '-50%',
              background:
                'conic-gradient(from 0deg, #FF7F50, #FF3366, #9933FF, #00C9FF, #FF7F50)',
              animation: 'spin 2s linear infinite',
              filter: 'blur(12px)',
              zIndex: 0,
            }}
          />
        )}
      </AnimatePresence>

      <div
        style={{
          position: 'absolute',
          inset: isSearching ? 2 : 0,
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderRadius: isSearching ? 30 : 32,
          zIndex: 1,
          transition: 'inset 0.3s ease, border-radius 0.3s ease',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          width: 500,
          height: '100%',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: 64,
            height: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            color: '#86868b',
          }}
        >
          <AnimatePresence mode="wait">
            {isSearching ? (
              <motion.div
                key="loader"
                initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.5, rotate: 90 }}
                transition={{ duration: 0.2 }}
              >
                <LoaderCircle size={24} style={{ animation: 'spin 1s linear infinite' }} />
              </motion.div>
            ) : (
              <motion.div
                key="search"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.2 }}
              >
                <Search size={24} color={isExpanded ? '#1d1d1f' : '#86868b'} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.input
              ref={inputRef}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10, transition: { duration: 0.1 } }}
              transition={{ delay: 0.1, duration: 0.3 }}
              style={{
                border: 'none',
                background: 'transparent',
                height: '100%',
                width: '100%',
                fontSize: 20,
                color: '#1d1d1f',
                paddingRight: 24,
                fontWeight: 400,
                fontFamily: 'inherit',
              }}
              placeholder="Search products..."
              value={query}
              onChange={onQueryChange}
              onKeyDown={onKeyDown}
              onBlur={onBlur}
              disabled={isSearching}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

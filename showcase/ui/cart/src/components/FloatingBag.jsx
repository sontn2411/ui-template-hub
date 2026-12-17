import { AnimatePresence, motion } from 'framer-motion';
import { BagIllustration } from './BagIllustration';

export function FloatingBag({ bagRef, cartCount, pendingOpen, bagItems, onOpenCart }) {
  return (
    <motion.div
      ref={bagRef}
      className="floating-bag"
      style={{ x: '-50%', y: '-50%' }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onOpenCart}
    >
      <BagIllustration size={110} openAmount={cartCount + pendingOpen} items={bagItems} />
      <span className="bag-label">Bag</span>
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.div
            key={cartCount}
            className="bag-badge"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 15 }}
          >
            {cartCount}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

import { AnimatePresence, motion } from 'framer-motion';

export function FlyingItemsLayer({ flyingItems, onFlyingComplete }) {
  return (
    <AnimatePresence>
      {flyingItems.map((item) => (
        <motion.img
          key={item.id}
          src={item.image}
          alt="flying"
          className="flying-item"
          initial={{
            x: item.startX,
            y: item.startY,
            width: item.width,
            height: item.height,
            opacity: 1,
            scale: 1,
          }}
          animate={{
            x: item.endX,
            y: [item.startY, item.startY - 80, item.endY],
            width: 38,
            height: 38,
            opacity: [1, 1, 0.9, 0],
            scale: [1, 0.7, 0.35],
          }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 0.9,
            x: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
            y: { duration: 0.9, ease: 'easeInOut', times: [0, 0.4, 1] },
            width: { duration: 0.9, ease: 'easeInOut' },
            height: { duration: 0.9, ease: 'easeInOut' },
            opacity: { duration: 0.9, times: [0, 0.3, 0.7, 1] },
            scale: { duration: 0.9, ease: 'easeInOut', times: [0, 0.4, 1] },
          }}
          style={{ top: 0, left: 0, borderRadius: '12px' }}
          onAnimationComplete={() => onFlyingComplete(item)}
        />
      ))}
    </AnimatePresence>
  );
}
